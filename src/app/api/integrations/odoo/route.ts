import { getOdooClient } from "@/lib/odoo/client";
import { syncAll } from "@/lib/odoo/sync";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const client = getOdooClient();
    if (!client) {
      return success({ configured: false, connected: false, message: "Odoo credentials not set in .env" });
    }
    const result = await client.testConnection();
    return success({ configured: true, ...result });
  } catch (error) {
    return handleError(error);
  }
}

export async function POST() {
  try {
    const client = getOdooClient();
    if (!client) {
      return success({ error: "Odoo not configured. Set ODOO_URL, ODOO_DB, ODOO_USER, ODOO_API_KEY in .env" });
    }
    const results = await syncAll();
    return success(results);
  } catch (error) {
    return handleError(error);
  }
}
