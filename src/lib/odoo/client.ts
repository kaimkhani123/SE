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
    const s = xml.trim();

    const innerContent = s.replace(/^<value>\s*/, "").replace(/\s*<\/value>$/, "").trim();

    if (innerContent.startsWith("<struct>")) {
      const obj: Record<string, unknown> = {};
      const inner = this.extractTag(s, "struct");
      if (inner) {
        for (const member of this.splitTags(inner, "member")) {
          const nameMatch = member.match(/<name>([\s\S]*?)<\/name>/);
          if (!nameMatch) continue;
          const valBlocks = this.splitValueTags(member);
          if (valBlocks.length > 0) {
            obj[nameMatch[1]] = this.parseXmlValue(valBlocks[0]);
          }
        }
      }
      return obj;
    }

    if (innerContent.startsWith("<array>")) {
      const values: unknown[] = [];
      const dataInner = this.extractTag(s, "data");
      if (dataInner) {
        for (const valBlock of this.splitValueTags(dataInner)) {
          values.push(this.parseXmlValue(valBlock));
        }
      }
      return values;
    }

    if (innerContent.startsWith("<int>") || innerContent.startsWith("<i4>")) {
      const m = innerContent.match(/^<(?:int|i4)>(-?\d+)<\/(?:int|i4)>$/);
      if (m) return parseInt(m[1]);
    }

    if (innerContent.startsWith("<boolean>")) {
      const m = innerContent.match(/^<boolean>([01])<\/boolean>$/);
      if (m) return m[1] === "1";
    }

    if (innerContent.startsWith("<double>")) {
      const m = innerContent.match(/^<double>([\d.eE+-]+)<\/double>$/);
      if (m) return parseFloat(m[1]);
    }

    if (innerContent.startsWith("<string>")) {
      const m = innerContent.match(/^<string>([\s\S]*)<\/string>$/);
      if (m) return m[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    }

    if (/^-?\d+$/.test(innerContent)) return parseInt(innerContent);

    return innerContent || s;
  }

  private extractTag(xml: string, tag: string): string | null {
    const open = `<${tag}>`;
    const close = `</${tag}>`;
    const start = xml.indexOf(open);
    if (start === -1) return null;
    const end = xml.lastIndexOf(close);
    if (end === -1) return null;
    return xml.slice(start + open.length, end);
  }

  private splitValueTags(xml: string): string[] {
    return this.splitTags(xml, "value");
  }

  private splitTags(xml: string, tag: string): string[] {
    const results: string[] = [];
    const open = `<${tag}>`;
    const openAlt = `<${tag} `;
    const close = `</${tag}>`;
    let pos = 0;
    while (pos < xml.length) {
      let start = xml.indexOf(open, pos);
      if (start === -1) {
        start = xml.indexOf(openAlt, pos);
        if (start === -1) break;
      }
      let depth = 1;
      let i = start + open.length;
      while (i < xml.length && depth > 0) {
        const nextOpen = xml.indexOf(open, i);
        const nextClose = xml.indexOf(close, i);
        if (nextClose === -1) break;
        if (nextOpen !== -1 && nextOpen < nextClose) {
          depth++;
          i = nextOpen + open.length;
        } else {
          depth--;
          if (depth === 0) {
            results.push(xml.slice(start, nextClose + close.length));
          }
          i = nextClose + close.length;
        }
      }
      pos = i;
    }
    return results;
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

    const paramStart = text.indexOf("<param>");
    const paramEnd = text.lastIndexOf("</param>");
    if (paramStart === -1 || paramEnd === -1) throw new Error("Invalid XML-RPC response");
    const paramContent = text.slice(paramStart + 7, paramEnd).trim();
    const valStart = paramContent.indexOf("<value>");
    const valEnd = paramContent.lastIndexOf("</value>");
    if (valStart === -1 || valEnd === -1) throw new Error("No value in XML-RPC response");
    const fullValue = paramContent.slice(valStart, valEnd + 8);
    return this.parseXmlValue(fullValue);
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
