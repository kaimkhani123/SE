import type { OdooConfig } from "@/lib/types";

export class OdooClient {
  private config: OdooConfig;
  private uid: number | null = null;

  constructor(config: OdooConfig) {
    this.config = config;
  }

  private buildXmlRpc(method: string, params: unknown[]): string {
    return `<?xml version="1.0"?><methodCall><methodName>${method}</methodName><params>${params.map((p) => `<param>${this.toXmlValue(p)}</param>`).join("")}</params></methodCall>`;
  }

  private toXmlValue(value: unknown): string {
    if (value === null || value === undefined) return "<value><boolean>0</boolean></value>";
    if (typeof value === "boolean") return `<value><boolean>${value ? 1 : 0}</boolean></value>`;
    if (typeof value === "number") return Number.isInteger(value) ? `<value><int>${value}</int></value>` : `<value><double>${value}</double></value>`;
    if (typeof value === "string") return `<value><string>${this.escapeXml(value)}</string></value>`;
    if (Array.isArray(value)) return `<value><array><data>${value.map((v) => this.toXmlValue(v)).join("")}</data></array></value>`;
    if (typeof value === "object") {
      const members = Object.entries(value as Record<string, unknown>)
        .map(([k, v]) => `<member><name>${this.escapeXml(k)}</name>${this.toXmlValue(v)}</member>`)
        .join("");
      return `<value><struct>${members}</struct></value>`;
    }
    return `<value><string>${String(value)}</string></value>`;
  }

  private escapeXml(str: string): string {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  private parseXmlValue(xml: string): unknown {
    const intMatch = xml.match(/<int>(-?\d+)<\/int>/);
    if (intMatch) return parseInt(intMatch[1]);

    const boolMatch = xml.match(/<boolean>([01])<\/boolean>/);
    if (boolMatch) return boolMatch[1] === "1";

    const strMatch = xml.match(/<string>([\s\S]*?)<\/string>/);
    if (strMatch) return strMatch[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

    const dblMatch = xml.match(/<double>([\d.+-]+)<\/double>/);
    if (dblMatch) return parseFloat(dblMatch[1]);

    if (xml.includes("<array>")) {
      const values: unknown[] = [];
      const dataMatch = xml.match(/<data>([\s\S]*?)<\/data>/);
      if (dataMatch) {
        const valRegex = /<value>([\s\S]*?)<\/value>/g;
        let m;
        while ((m = valRegex.exec(dataMatch[1])) !== null) {
          values.push(this.parseXmlValue(m[0]));
        }
      }
      return values;
    }

    if (xml.includes("<struct>")) {
      const obj: Record<string, unknown> = {};
      const memberRegex = /<member>\s*<name>([\s\S]*?)<\/name>\s*<value>([\s\S]*?)<\/value>\s*<\/member>/g;
      let m;
      while ((m = memberRegex.exec(xml)) !== null) {
        obj[m[1]] = this.parseXmlValue(`<value>${m[2]}</value>`);
      }
      return obj;
    }

    const fallback = xml.match(/<value>([\s\S]*?)<\/value>/);
    if (fallback) return fallback[1].trim();

    return xml;
  }

  private async xmlRpc(endpoint: string, method: string, params: unknown[]): Promise<unknown> {
    const body = this.buildXmlRpc(method, params);
    const response = await fetch(`${this.config.url}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "text/xml" },
      body,
    });

    if (!response.ok) {
      throw new Error(`Odoo HTTP ${response.status}: ${response.statusText}`);
    }

    const text = await response.text();
    if (text.includes("<fault>")) {
      const faultStr = text.match(/<string>([\s\S]*?)<\/string>/)?.[1] || "Unknown Odoo error";
      throw new Error(`Odoo Fault: ${faultStr}`);
    }

    const resultMatch = text.match(/<params>\s*<param>\s*<value>([\s\S]*?)<\/value>\s*<\/param>\s*<\/params>/);
    if (!resultMatch) throw new Error("Invalid XML-RPC response");
    return this.parseXmlValue(`<value>${resultMatch[1]}</value>`);
  }

  async authenticate(): Promise<number> {
    const result = await this.xmlRpc("/xmlrpc/2/common", "authenticate", [
      this.config.db,
      this.config.username,
      this.config.apiKey,
      {},
    ]);
    const uid = Number(result);
    if (!uid || isNaN(uid)) throw new Error("Odoo authentication failed");
    this.uid = uid;
    return this.uid;
  }

  async execute(model: string, method: string, args: unknown[], kwargs: Record<string, unknown> = {}): Promise<unknown> {
    if (!this.uid) await this.authenticate();
    return this.xmlRpc("/xmlrpc/2/object", "execute_kw", [
      this.config.db,
      this.uid!,
      this.config.apiKey,
      model,
      method,
      args,
      kwargs,
    ]);
  }

  async searchRead(
    model: string,
    domain: unknown[][] = [],
    fields: string[] = [],
    limit = 100,
    offset = 0,
  ): Promise<Record<string, unknown>[]> {
    const result = await this.execute(model, "search_read", [domain], {
      fields,
      limit,
      offset,
      order: "id desc",
    });
    return result as Record<string, unknown>[];
  }

  async read(model: string, ids: number[], fields: string[] = []): Promise<Record<string, unknown>[]> {
    return (await this.execute(model, "read", [ids], { fields })) as Record<string, unknown>[];
  }

  async create(model: string, values: Record<string, unknown>): Promise<number> {
    return (await this.execute(model, "create", [values])) as number;
  }

  async write(model: string, ids: number[], values: Record<string, unknown>): Promise<boolean> {
    return (await this.execute(model, "write", [ids, values])) as boolean;
  }

  async testConnection(): Promise<{ success: boolean; uid?: number; error?: string }> {
    try {
      const uid = await this.authenticate();
      return { success: true, uid };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : "Connection failed" };
    }
  }
}

let cachedClient: OdooClient | null = null;

export function getOdooClient(): OdooClient | null {
  const url = process.env.ODOO_URL;
  const db = process.env.ODOO_DB;
  const username = process.env.ODOO_USER;
  const apiKey = process.env.ODOO_API_KEY;

  if (!url || !db || !username || !apiKey) return null;

  if (!cachedClient) {
    cachedClient = new OdooClient({ url, db, username, apiKey });
  }
  return cachedClient;
}
