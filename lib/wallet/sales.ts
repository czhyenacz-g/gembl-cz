// Prodej G za skutečné peníze je fail-closed: běží jen při
// CREDIT_SALES_ENABLED=true (server) a NEXT_PUBLIC_CREDIT_SALES_ENABLED=true
// (tlačítka v UI). Důvod (LEGAL_AUDIT_2026, 2026-12-19): web prodává
// spotřebitelům digitální obsah bez obchodních podmínek, údajů o prodávajícím,
// informace o ochraně osobních údajů a věkového omezení. Zapnout až po doplnění.
// Webhook (app/api/stripe/webhook) se tím nevypíná — dříve zaplacené platby
// se dál připíšou.

export function isCreditSalesEnabled(): boolean {
  return process.env.CREDIT_SALES_ENABLED === "true";
}

export const CREDIT_SALES_ENABLED_CLIENT = process.env.NEXT_PUBLIC_CREDIT_SALES_ENABLED === "true";
