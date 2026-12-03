import type { OdooConfig } from "@/lib/types";

interface OdooRpcResponse {
  jsonrpc: string;
  id: number;
  result?: unknown;
  error?: { message: string; data: { message: string } };
}

export class OdooClient {
  private config: OdooConfig;
  private uid: number | null = null;

  constructor(config: OdooConfig) {
    this.config = config;
  }

  private async rpc(endpoint: string, params: Record<string, unknown>): Promise<unknown> {
    const response = await fetch(`${this.config.url}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "call", params }),
    });

    if (!response.ok) {
      throw new Error(`Odoo HTTP ${response.status}: ${response.statusText}`);
    }

    const data = (await response.json()) as OdooRpcResponse;
    if (data.error) {
      throw new Error(`Odoo RPC Error: ${data.error.data?.message || data.error.message}`);
    }
    return data.result;
  }

  async authenticate(): Promise<number> {
    const result = await this.rpc("/web/session/authenticate", {
      db: this.config.db,
      login: this.config.username,
      password: this.config.apiKey,
    });
    const session = result as { uid: number };
    if (!session.uid) throw new Error("Odoo authentication failed");
    this.uid = session.uid;
    return this.uid;
  }

  async searchRead(
    model: string,
    domain: unknown[][] = [],
    fields: string[] = [],
    limit = 100,
    offset = 0,
  ): Promise<Record<string, unknown>[]> {
    if (!this.uid) await this.authenticate();
    const result = await this.rpc("/web/dataset/call_kw", {
      model,
      method: "search_read",
      args: [domain],
      kwargs: { fields, limit, offset, order: "id desc" },
    });
    return result as Record<string, unknown>[];
  }

  async read(model: string, ids: number[], fields: string[] = []): Promise<Record<string, unknown>[]> {
    if (!this.uid) await this.authenticate();
    const result = await this.rpc("/web/dataset/call_kw", {
      model,
      method: "read",
      args: [ids],
      kwargs: { fields },
    });
    return result as Record<string, unknown>[];
  }

  async create(model: string, values: Record<string, unknown>): Promise<number> {
    if (!this.uid) await this.authenticate();
    const result = await this.rpc("/web/dataset/call_kw", {
      model,
      method: "create",
      args: [values],
      kwargs: {},
    });
    return result as number;
  }

  async write(model: string, ids: number[], values: Record<string, unknown>): Promise<boolean> {
    if (!this.uid) await this.authenticate();
    const result = await this.rpc("/web/dataset/call_kw", {
      model,
      method: "write",
      args: [ids, values],
      kwargs: {},
    });
    return result as boolean;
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
