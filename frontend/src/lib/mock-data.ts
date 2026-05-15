/**
 * Mock data for development and demo purposes.
 * In production, this would come from the backend API + Stellar network.
 */

import type {
  Transfer,
  SplitRule,
  CreditScore,
  SavingsVault,
  AgenticConfig,
  ExchangeRate,
} from "@/types";

export const MOCK_WALLET_ADDRESS = "GBXYZ...DEMO1234";

export const MOCK_SPLIT_RULE: SplitRule = {
  id: "rule-1",
  ownerId: MOCK_WALLET_ADDRESS,
  recipients: [
    { id: "r1", address: "GABCD...WIFE", label: "Wife", percentage: 50 },
    { id: "r2", address: "GVAULT...SAVE", label: "Savings", percentage: 30 },
    { id: "r3", address: "GBILL...AUTO", label: "Bills", percentage: 20 },
  ],
  isActive: true,
  createdAt: "2026-05-01T00:00:00Z",
};

export const MOCK_TRANSFERS: Transfer[] = [
  {
    id: "tx-1",
    fromAddress: MOCK_WALLET_ADDRESS,
    toAddress: "GABCD...WIFE",
    amount: 1000,
    currency: "kUSDC",
    status: "completed",
    txHash: "abc123def456",
    splitRuleId: "rule-1",
    createdAt: "2026-05-15T10:30:00Z",
  },
  {
    id: "tx-2",
    fromAddress: MOCK_WALLET_ADDRESS,
    toAddress: "GABCD...WIFE",
    amount: 1000,
    currency: "kUSDC",
    status: "completed",
    txHash: "def456ghi789",
    splitRuleId: "rule-1",
    createdAt: "2026-04-15T09:00:00Z",
  },
  {
    id: "tx-3",
    fromAddress: MOCK_WALLET_ADDRESS,
    toAddress: "GABCD...WIFE",
    amount: 1050,
    currency: "kUSDC",
    status: "completed",
    txHash: "ghi789jkl012",
    splitRuleId: "rule-1",
    createdAt: "2026-03-15T11:00:00Z",
  },
];

export const MOCK_CREDIT_SCORE: CreditScore = {
  score: 720,
  totalTransfers: 6,
  consistencyPct: 92,
  savingsRatio: 30,
  maxLoanAmount: 3_500_000,
  lastUpdated: "2026-05-15T10:30:00Z",
  eligible: true,
};

export const MOCK_SAVINGS_VAULT: SavingsVault = {
  id: "vault-1",
  ownerId: MOCK_WALLET_ADDRESS,
  balance: 4_950_000,
  targetAmount: 10_000_000,
  lockUntil: "2026-12-31T00:00:00Z",
  yieldEnabled: true,
  createdAt: "2026-01-01T00:00:00Z",
};

export const MOCK_AGENTIC_CONFIG: AgenticConfig = {
  id: "agent-1",
  ownerId: MOCK_WALLET_ADDRESS,
  amount: 2000,
  currency: "MYR",
  windowStart: 20,
  windowEnd: 28,
  strategy: "above_average",
  isActive: true,
  lastExecuted: "2026-04-22T14:00:00Z",
};

export const MOCK_RATES: ExchangeRate[] = [
  { from: "MYR", to: "IDR", rate: 3650, timestamp: "2026-05-15T00:00:00Z" },
  { from: "MYR", to: "IDR", rate: 3620, timestamp: "2026-05-14T00:00:00Z" },
  { from: "MYR", to: "IDR", rate: 3580, timestamp: "2026-05-13T00:00:00Z" },
  { from: "MYR", to: "IDR", rate: 3600, timestamp: "2026-05-12T00:00:00Z" },
  { from: "MYR", to: "IDR", rate: 3590, timestamp: "2026-05-11T00:00:00Z" },
  { from: "MYR", to: "IDR", rate: 3610, timestamp: "2026-05-10T00:00:00Z" },
  { from: "MYR", to: "IDR", rate: 3570, timestamp: "2026-05-09T00:00:00Z" },
];
