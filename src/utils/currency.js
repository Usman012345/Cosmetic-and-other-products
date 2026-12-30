import { BRAND_TEMPLATE } from '../../shared/brandTemplate.js';

/**
 * Formats a numeric amount in Pakistani Rupees (PKR) using `en-PK` grouping.
 * Returns an empty string for null, undefined, or non-numeric inputs.
 */
export function formatPKR(amount) {
  if (amount === null || amount === undefined || amount === '' || Number.isNaN(Number(amount))) {
    return '';
  }
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) return '';
  return `${BRAND_TEMPLATE.currencyPrefix}${new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
  }).format(numeric)}`;
}
