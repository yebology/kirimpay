/**
 * Formatting utilities for currency, dates, and display values.
 */

/** Format number as currency (e.g., "Rp 16,500,000") */
export function formatCurrency(
  amount: number,
  currency: "IDR" | "MYR" | "SGD" | "USD" = "IDR"
): string {
  const config: Record<string, { locale: string; currency: string }> = {
    IDR: { locale: "id-ID", currency: "IDR" },
    MYR: { locale: "ms-MY", currency: "MYR" },
    SGD: { locale: "en-SG", currency: "SGD" },
    USD: { locale: "en-US", currency: "USD" },
  };

  const { locale, currency: curr } = config[currency];

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: curr,
    minimumFractionDigits: 0,
    maximumFractionDigits: currency === "IDR" ? 0 : 2,
  }).format(amount);
}

/** Format token amount (e.g., "1,000.00 kUSDC") */
export function formatToken(amount: number, token: string): string {
  return `${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)} ${token}`;
}

/** Format percentage (e.g., "50%") */
export function formatPercentage(value: number): string {
  return `${value}%`;
}

/** Format relative time (e.g., "2 hours ago") */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
  });
}

/** Truncate wallet address (e.g., "GABCD...WXYZ") */
export function truncateAddress(address: string, chars = 4): string {
  if (address.length <= chars * 2 + 3) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

/** Format credit score with tier label */
export function formatCreditScore(score: number): string {
  return `${score}/1000`;
}
