/**
 * Backend API client for KirimPay.
 * Provides typed methods for all backend endpoints.
 * NOT wired to UI yet — frontend uses mock data for now.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

/** Standardized API response envelope from backend. */
interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}

/** Generic fetch wrapper with wallet auth header. */
async function request<T>(
  path: string,
  options: RequestInit = {},
  walletAddress?: string
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (walletAddress) {
    headers["X-Wallet-Address"] = walletAddress;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const json: ApiResponse<T> = await res.json();

  if (!json.success) {
    throw new Error(json.error || "Unknown API error");
  }

  return json.data as T;
}

// ---------------------------------------------------------------------------
// Health
// ---------------------------------------------------------------------------

export async function getHealth() {
  return request<{ status: string; version: string }>("/health");
}

// ---------------------------------------------------------------------------
// Transfer
// ---------------------------------------------------------------------------

interface TransferInput {
  amount: number;
  currency?: string;
}

interface TransferResult {
  transfer_id: string;
  tx_hash: string;
  amount: number;
  currency: string;
  idr_equivalent: number;
  split: { label: string; percentage: number; amount_idr: number }[];
}

export async function createTransfer(
  input: TransferInput,
  walletAddress: string
) {
  return request<TransferResult>(
    "/transfer",
    { method: "POST", body: JSON.stringify(input) },
    walletAddress
  );
}

interface TransferRecord {
  id: string;
  from_address: string;
  to_address: string;
  amount: number;
  currency: string;
  status: string;
  tx_hash: string | null;
  split_rule_id: string | null;
  created_at: string;
}

export async function getTransfers(walletAddress: string) {
  return request<TransferRecord[]>("/transfers", {}, walletAddress);
}

// ---------------------------------------------------------------------------
// Split Rules
// ---------------------------------------------------------------------------

interface RecipientInput {
  address: string;
  label: string;
  percentage: number;
}

interface SplitRuleData {
  id: string;
  owner_address: string;
  recipients: { id: string; address: string; label: string; percentage: number }[];
  is_active: boolean;
  created_at: string;
}

export async function getActiveRule(walletAddress: string) {
  return request<SplitRuleData | null>("/rules", {}, walletAddress);
}

export async function createRule(
  recipients: RecipientInput[],
  walletAddress: string
) {
  return request<SplitRuleData>(
    "/rules",
    { method: "POST", body: JSON.stringify({ recipients }) },
    walletAddress
  );
}

export async function updateRule(
  ruleId: string,
  recipients: RecipientInput[],
  walletAddress: string
) {
  return request<SplitRuleData>(
    `/rules/${ruleId}`,
    { method: "PUT", body: JSON.stringify({ recipients }) },
    walletAddress
  );
}

// ---------------------------------------------------------------------------
// Credit Score
// ---------------------------------------------------------------------------

interface CreditScoreData {
  score: number;
  total_transfers: number;
  consistency_pct: number;
  savings_ratio: number;
  max_loan_amount: number;
  eligible: boolean;
  last_updated: string;
}

export async function getCreditScore(walletAddress: string) {
  return request<CreditScoreData>("/credit", {}, walletAddress);
}

// ---------------------------------------------------------------------------
// Savings Vault
// ---------------------------------------------------------------------------

interface SavingsVaultData {
  id: string;
  owner_address: string;
  balance: number;
  target_amount: number;
  lock_until: string;
  yield_enabled: boolean;
  created_at: string;
}

interface CreateVaultInput {
  target_amount: number;
  lock_until: string; // ISO datetime
}

export async function getSavingsVault(walletAddress: string) {
  return request<SavingsVaultData | null>("/savings", {}, walletAddress);
}

export async function createSavingsVault(
  input: CreateVaultInput,
  walletAddress: string
) {
  return request<SavingsVaultData>(
    "/savings",
    { method: "POST", body: JSON.stringify(input) },
    walletAddress
  );
}

export async function withdrawSavings(amount: number, walletAddress: string) {
  return request<SavingsVaultData>(
    `/savings/withdraw?amount=${amount}`,
    { method: "POST" },
    walletAddress
  );
}

// ---------------------------------------------------------------------------
// Agentic Payments
// ---------------------------------------------------------------------------

interface RateData {
  from: string;
  to: string;
  rate: number;
  timestamp: string;
}

interface RateEvaluation {
  above_average: boolean;
  current_rate: number;
  average: number;
  difference_pct: number;
}

interface AgentExecution {
  executed: boolean;
  reason: string;
  rate: number;
  savings_pct?: number;
  tx_hash?: string;
  average?: number;
}

export async function getCurrentRate(
  fromCurrency: string = "MYR",
  toCurrency: string = "IDR",
  walletAddress: string
) {
  return request<RateData>(
    `/agent/rate?from_currency=${fromCurrency}&to_currency=${toCurrency}`,
    {},
    walletAddress
  );
}

export async function getRateHistory(
  fromCurrency: string = "MYR",
  toCurrency: string = "IDR",
  days: number = 7,
  walletAddress: string
) {
  return request<RateData[]>(
    `/agent/rate/history?from_currency=${fromCurrency}&to_currency=${toCurrency}&days=${days}`,
    {},
    walletAddress
  );
}

export async function evaluateTiming(walletAddress: string) {
  return request<RateEvaluation>("/agent/evaluate", {}, walletAddress);
}

export async function executeAgenticPayment(walletAddress: string) {
  return request<AgentExecution>(
    "/agent/execute",
    { method: "POST" },
    walletAddress
  );
}
