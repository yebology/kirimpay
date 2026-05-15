/**
 * Core domain types for KirimPay.
 */

/** Recipient in a split rule */
export interface Recipient {
  id: string;
  address: string;
  label: string;
  percentage: number; // 0-100
}

/** Split rule configuration */
export interface SplitRule {
  id: string;
  ownerId: string;
  recipients: Recipient[];
  isActive: boolean;
  createdAt: string;
}

/** Transfer record */
export interface Transfer {
  id: string;
  fromAddress: string;
  toAddress: string;
  amount: number;
  currency: "kUSDC" | "kIDRX";
  status: "pending" | "completed" | "failed";
  txHash: string;
  splitRuleId?: string;
  createdAt: string;
}

/** Credit score data */
export interface CreditScore {
  score: number; // 0-1000
  totalTransfers: number;
  consistencyPct: number; // 0-100
  savingsRatio: number; // 0-100
  maxLoanAmount: number;
  lastUpdated: string;
  eligible: boolean;
}

/** Savings vault */
export interface SavingsVault {
  id: string;
  ownerId: string;
  balance: number;
  targetAmount: number;
  lockUntil: string;
  yieldEnabled: boolean;
  createdAt: string;
}

/** Agentic payment config */
export interface AgenticConfig {
  id: string;
  ownerId: string;
  amount: number;
  currency: "MYR" | "SGD";
  windowStart: number; // day of month (1-28)
  windowEnd: number;
  strategy: "above_average" | "highest_in_window";
  isActive: boolean;
  lastExecuted?: string;
}

/** Exchange rate data point */
export interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
  timestamp: string;
}

/** User wallet state */
export interface WalletState {
  address: string | null;
  isConnected: boolean;
  balance: {
    kUSDC: number;
    kIDRX: number;
  };
}

/** Navigation item */
export interface NavItem {
  label: string;
  href: string;
  icon: string;
}
