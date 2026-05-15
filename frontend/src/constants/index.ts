/**
 * Application constants for KirimPay.
 */

/** Mock exchange rate: 1 kUSDC = 16,500 kIDRX */
export const MOCK_EXCHANGE_RATE = 16_500;

/** Stellar network fee (in USD equivalent) */
export const STELLAR_FEE_USD = 0.00001;

/** Minimum credit score for loan eligibility */
export const MIN_CREDIT_SCORE_FOR_LOAN = 600;

/** Maximum loan amount (in kIDRX) */
export const MAX_LOAN_AMOUNT = 5_000_000;

/** Minimum months of consistent transfers for credit eligibility */
export const MIN_MONTHS_FOR_CREDIT = 3;

/** Default split rule percentages */
export const DEFAULT_SPLIT = {
  family: 50,
  savings: 30,
  bills: 20,
} as const;

/** Navigation items for bottom nav */
export const NAV_ITEMS = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Send", href: "/send", icon: "send" },
  { label: "Rules", href: "/rules", icon: "split" },
  { label: "Savings", href: "/savings", icon: "piggy-bank" },
  { label: "Credit", href: "/credit", icon: "trending-up" },
] as const;

/** Transfer status labels */
export const TRANSFER_STATUS = {
  pending: { label: "Processing", color: "warning" },
  completed: { label: "Completed", color: "success" },
  failed: { label: "Failed", color: "destructive" },
} as const;

/** Credit score tiers */
export const CREDIT_TIERS = [
  { min: 0, max: 299, label: "Building", color: "muted" },
  { min: 300, max: 499, label: "Fair", color: "warning" },
  { min: 500, max: 699, label: "Good", color: "chart-2" },
  { min: 700, max: 849, label: "Very Good", color: "primary" },
  { min: 850, max: 1000, label: "Excellent", color: "success" },
] as const;

/** Supported currencies */
export const CURRENCIES = {
  MYR: { symbol: "RM", name: "Malaysian Ringgit", flag: "🇲🇾" },
  SGD: { symbol: "S$", name: "Singapore Dollar", flag: "🇸🇬" },
  IDR: { symbol: "Rp", name: "Indonesian Rupiah", flag: "🇮🇩" },
} as const;
