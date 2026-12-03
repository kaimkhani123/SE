import { getOdooClient } from "@/lib/odoo/client";
import { isAIConfigured } from "@/lib/ai/client";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const dbConfigured = Boolean(process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("placeholder"));
    const odooConfigured = Boolean(getOdooClient());
    const aiConfigured = isAIConfigured();
    const gmailConfigured = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

    return success({
      database: { configured: dbConfigured, label: "PostgreSQL" },
      odoo: { configured: odooConfigured, label: "Odoo ERP" },
      ai: { configured: aiConfigured, label: "Claude AI" },
      gmail: { configured: gmailConfigured, label: "Gmail" },
    });
  } catch (error) {
    return handleError(error);
  }
}
