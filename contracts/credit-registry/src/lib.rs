#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Vec};

/// Individual transfer record for scoring.
#[contracttype]
#[derive(Clone)]
pub struct TransferRecord {
    pub amount: i128,
    pub timestamp: u64,
}

/// Credit score data stored on-chain.
#[contracttype]
#[derive(Clone)]
pub struct CreditScore {
    pub score: u32,           // 0-1000
    pub total_transfers: u32,
    pub consistency_pct: u32, // 0-100
    pub savings_ratio: u32,   // 0-100
    pub max_loan_amount: i128,
    pub last_updated: u64,
}

/// Storage keys.
#[contracttype]
pub enum DataKey {
    History(Address),  // user -> Vec<TransferRecord>
    Score(Address),    // user -> CreditScore
    Admin,             // admin address (split contract)
}

/// Scoring weights (basis points, sum = 10000)
const FREQUENCY_WEIGHT: u32 = 3000;
const CONSISTENCY_WEIGHT: u32 = 3000;
const SAVINGS_WEIGHT: u32 = 2500;
const VOLUME_WEIGHT: u32 = 1500;

/// Expected transfers per scoring period
const EXPECTED_TRANSFERS: u32 = 6;
/// Volume threshold for max score (in token units)
const VOLUME_THRESHOLD: i128 = 12000;
/// Minimum score for loan eligibility
const MIN_LOAN_SCORE: u32 = 600;
/// Maximum loan amount
const MAX_LOAN: i128 = 5_000_000;

#[contract]
pub struct CreditRegistry;

#[contractimpl]
impl CreditRegistry {
    /// Initialize the contract with an admin (typically the split contract).
    pub fn initialize(env: Env, admin: Address) {
        env.storage().persistent().set(&DataKey::Admin, &admin);
    }

    /// Record a completed transfer. Called after each successful split execution.
    pub fn record_transfer(env: Env, user: Address, amount: i128, timestamp: u64) {
        user.require_auth();

        let mut history: Vec<TransferRecord> = env
            .storage()
            .persistent()
            .get(&DataKey::History(user.clone()))
            .unwrap_or(Vec::new(&env));

        history.push_back(TransferRecord { amount, timestamp });

        // Keep last 12 records max
        if history.len() > 12 {
            history.remove(0);
        }

        env.storage()
            .persistent()
            .set(&DataKey::History(user.clone()), &history);

        // Recalculate score
        let score = Self::_calculate_score(&env, &history);
        env.storage()
            .persistent()
            .set(&DataKey::Score(user), &score);
    }

    /// Get the current credit score for a user.
    pub fn get_score(env: Env, user: Address) -> CreditScore {
        env.storage()
            .persistent()
            .get(&DataKey::Score(user))
            .unwrap_or(CreditScore {
                score: 0,
                total_transfers: 0,
                consistency_pct: 0,
                savings_ratio: 0,
                max_loan_amount: 0,
                last_updated: 0,
            })
    }

    /// Check if a user is eligible for a loan of the given amount.
    pub fn check_eligibility(env: Env, user: Address, loan_amount: i128) -> bool {
        let score = Self::get_score(env, user);
        score.score >= MIN_LOAN_SCORE && loan_amount <= score.max_loan_amount
    }

    /// Internal: calculate score from transfer history.
    fn _calculate_score(env: &Env, history: &Vec<TransferRecord>) -> CreditScore {
        let total_transfers = history.len() as u32;

        if total_transfers == 0 {
            return CreditScore {
                score: 0,
                total_transfers: 0,
                consistency_pct: 0,
                savings_ratio: 0,
                max_loan_amount: 0,
                last_updated: env.ledger().timestamp(),
            };
        }

        // Frequency score (0-100)
        let frequency_score: u32 = if total_transfers >= EXPECTED_TRANSFERS {
            100
        } else {
            (total_transfers * 100) / EXPECTED_TRANSFERS
        };

        // Calculate mean amount
        let mut total_volume: i128 = 0;
        for i in 0..history.len() {
            total_volume += history.get(i).unwrap().amount;
        }
        let mean = total_volume / total_transfers as i128;

        // Calculate variance for consistency score
        let mut variance_sum: i128 = 0;
        for i in 0..history.len() {
            let diff = history.get(i).unwrap().amount - mean;
            variance_sum += diff * diff;
        }
        let variance = variance_sum / total_transfers as i128;

        // Lower variance = higher consistency
        let consistency_score: u32 = if mean == 0 {
            0
        } else {
            let cv = (variance * 100) / (mean * mean); // coefficient of variation squared * 100
            if cv > 100 { 0 } else { (100 - cv) as u32 }
        };

        // Savings ratio: assume 30% for all transfers with split (simplified)
        let savings_ratio: u32 = 30;

        // Volume score (0-100)
        let volume_score: u32 = if total_volume >= VOLUME_THRESHOLD {
            100
        } else {
            ((total_volume * 100) / VOLUME_THRESHOLD) as u32
        };

        // Weighted total (0-1000)
        let raw_score = (FREQUENCY_WEIGHT * frequency_score
            + CONSISTENCY_WEIGHT * consistency_score
            + SAVINGS_WEIGHT * savings_ratio
            + VOLUME_WEIGHT * volume_score)
            / 10; // divide by 10 to get 0-1000 scale

        let max_loan = if raw_score >= 850 {
            MAX_LOAN
        } else if raw_score >= 700 {
            MAX_LOAN * 7 / 10
        } else if raw_score >= MIN_LOAN_SCORE {
            MAX_LOAN * 4 / 10
        } else {
            0
        };

        CreditScore {
            score: raw_score,
            total_transfers,
            consistency_pct: consistency_score,
            savings_ratio,
            max_loan_amount: max_loan,
            last_updated: env.ledger().timestamp(),
        }
    }
}

#[cfg(test)]
mod test;
