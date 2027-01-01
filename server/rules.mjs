// Trade rules with no I/O, so they can be tested on their own.
export const STAGES = ['New Enquiry', 'Qualified Lead', 'Supplier Matching', 'Compliance Review', 'Quotation Preparation', 'Quotation Sent', 'Sample Requested', 'Negotiation', 'Contract', 'Order Confirmed', 'Shipment', 'Delivered', 'Payment Received', 'Commission Received', 'Repeat Order', 'Lost Opportunity'];
export const CHECKS = ['company_verification', 'beneficial_ownership', 'product_classification', 'hs_code', 'country_of_origin', 'raw_material_origin', 'destination_restrictions', 'sanctions_screening', 'export_control', 'end_user', 'end_use', 'certifications', 'import_permits', 'banking_eligibility', 'shipping_eligibility', 'commercial_authorization'];
export const CHECK_STATUS = ['Pending', 'Under Review', 'Approved', 'Restricted', 'Rejected'];
export const LOST = 16, WON_FROM = 10;
const n = (x) => (x === null || x === undefined || x === '' ? null : Number(x));
const round = (x) => (x === null ? null : Math.round((x + Number.EPSILON) * 100) / 100);

export function money(o) {
  const q = n(o.quantity), p = n(o.unit_price), rate = n(o.commission_rate), fixed = n(o.commission_fixed);
  const total = q !== null && p !== null ? q * p : null;
  let exp = null;
  if (o.commission_type === 'percentage' && total !== null && rate !== null) exp = (total * rate) / 100;
  if (o.commission_type === 'fixed') exp = fixed;
  if (o.commission_type === 'per_mt' && q !== null && rate !== null) exp = o.unit === 'MT' ? q * rate : o.unit === 'KG' ? (q / 1000) * rate : null;
  if (o.commission_type === 'per_cbm' && q !== null && rate !== null) exp = o.unit === 'CBM' ? q * rate : null;
  if (o.commission_type === 'retainer' && rate !== null && n(o.retainer_months) !== null) exp = rate * n(o.retainer_months);
  if (o.commission_type === 'mixed' && total !== null && rate !== null && fixed !== null) exp = (total * rate) / 100 + fixed;
  const rev = n(o.actual_revenue) ?? exp;
  return { total_value: round(total), expected_revenue: round(exp), net_contribution: rev === null ? null : round(rev - (n(o.trade_costs) ?? 0)) };
}

// Returns the reasons a move is not allowed; an empty list means it may proceed.
const norm = (v) => (v ?? '').trim().toLocaleLowerCase('tr').replace(/\s+/g, ' ');
export function blockers(to, checks, supplier, deal = {}) {
  if (to === LOST || to <= 4) return [];
  const out = CHECKS.filter((k) => checks[k] !== 'Approved').map((k) => `check:${k}`);
  // Origin follows real production. No approval can override a mismatch: transit or re-invoicing does not change origin.
  if (!norm(deal.production_country) || !norm(deal.declared_origin)) out.push('origin:missing');
  else if (norm(deal.production_country) !== norm(deal.declared_origin)) out.push('origin:mismatch');
  if (norm(deal.payer) && norm(deal.payer) !== norm(deal.buyer) && checks.banking_eligibility !== 'Approved') out.push('payer:third_party');
  if (!supplier) out.push('supplier:missing');
  else if (!(to >= 9 ? ['Authorized', 'Active'] : ['Verified', 'Authorized', 'Active']).includes(supplier.status)) out.push(to >= 9 ? 'supplier:not_authorized' : 'supplier:not_verified');
  return out;
}

export function supplierBlockers(s) {
  const out = [];
  if (['Verified', 'Authorized', 'Active'].includes(s.status) && s.verification_status !== 'Approved') out.push('verification_not_approved');
  if (['Authorized', 'Active'].includes(s.status)) { if (s.compliance_status !== 'Approved') out.push('compliance_not_approved'); if (!s.authorization_date || !s.authorization_ref) out.push('written_authorization_missing'); }
  return out;
}

const need = ['name', 'slug', 'desc', 'lead'], lists = ['grades', 'uses', 'spec'];
export const contentComplete = (c) => !!c && ['en', 'ru', 'tr'].every((l) => c[l] && need.every((k) => typeof c[l][k] === 'string' && c[l][k].trim()) && /^[a-z0-9-]+$/.test(c[l].slug) && lists.every((k) => Array.isArray(c[l][k]) && c[l][k].length && c[l][k].every((x) => typeof x === 'string')) && Array.isArray(c[l].faq) && c[l].faq.every((f) => Array.isArray(f) && f.length === 2 && f.every((x) => typeof x === 'string')));

export function productBlockers(p, supplier) {
  const out = [];
  if (!['sourcing', 'verified'].includes(p.status)) return out;
  if (p.locked) out.push('product_locked');
  if (!p.builtin && !contentComplete(p.content)) out.push('page_content_incomplete');
  if (p.status === 'verified' && !(supplier && ['Authorized', 'Active'].includes(supplier.status))) out.push('authorized_supplier_required');
  return out;
}

// Sums per currency; converts only when every currency has a stored rate.
export function sumByCurrency(rows, rates) {
  const by = {};
  for (const r of rows) if (n(r.amount)) by[r.currency] = round((by[r.currency] ?? 0) + n(r.amount));
  const missing = Object.keys(by).filter((c) => c !== 'USD' && !rates[c]);
  return { by, usd: missing.length || !Object.keys(by).length ? null : round(Object.entries(by).reduce((a, [c, v]) => a + v * (c === 'USD' ? 1 : Number(rates[c].usd_per_unit)), 0)), missing };
}
