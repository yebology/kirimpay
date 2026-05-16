#![no_std]

use soroban_sdk::{
    contract, contractimpl, contracttype, token, Address, Env, String, Vec,
};

/// Recipient in a split rule — receives a percentage of each transfer.
#[contracttype]
#[derive(Clone)]
pub struct Recipient {
    pub address: Address,
    pub percentage: u32, // basis points: 5000 = 50%
    pub label: String,
}

/// Stored split rule configuration.
#[contracttype]
#[derive(Clone)]
pub struct SplitRule {
    pub owner: Address,
    pub recipients: Vec<Recipient>,
    pub is_active: bool,
}

/// Storage keys for the contract.
#[contracttype]
pub enum DataKey {
    Rule(Address),     // owner -> SplitRule
    RuleCount,         // total rules created
}

#[contract]
pub struct SplitContract;

#[contractimpl]
impl SplitContract {
    /// Create or update a split rule for the caller.
    /// Percentages must sum to 10000 (100% in basis points).
    pub fn create_rule(env: Env, owner: Address, recipients: Vec<Recipient>) -> bool {
        owner.require_auth();

        // Validate percentages sum to 10000 (100%)
        let mut total: u32 = 0;
        for i in 0..recipients.len() {
            total += recipients.get(i).unwrap().percentage;
        }
        assert!(total == 10000, "percentages must sum to 10000");

        let rule = SplitRule {
            owner: owner.clone(),
            recipients,
            is_active: true,
        };

        env.storage().persistent().set(&DataKey::Rule(owner), &rule);
        true
    }

    /// Execute split: distributes token amount according to the owner's rule.
    /// Called by the owner (or authorized agent) to split funds.
    pub fn execute_split(
        env: Env,
        owner: Address,
        token_address: Address,
        amount: i128,
    ) -> bool {
        owner.require_auth();

        let rule: SplitRule = env
            .storage()
            .persistent()
            .get(&DataKey::Rule(owner.clone()))
            .expect("no split rule found");

        assert!(rule.is_active, "split rule is not active");
        assert!(amount > 0, "amount must be positive");

        let token_client = token::Client::new(&env, &token_address);

        // Distribute to each recipient based on percentage
        for i in 0..rule.recipients.len() {
            let recipient = rule.recipients.get(i).unwrap();
            let share = (amount * recipient.percentage as i128) / 10000;
            if share > 0 {
                token_client.transfer(&owner, &recipient.address, &share);
            }
        }

        true
    }

    /// Get the split rule for an owner.
    pub fn get_rule(env: Env, owner: Address) -> SplitRule {
        env.storage()
            .persistent()
            .get(&DataKey::Rule(owner))
            .expect("no split rule found")
    }

    /// Deactivate a split rule.
    pub fn deactivate_rule(env: Env, owner: Address) -> bool {
        owner.require_auth();

        let mut rule: SplitRule = env
            .storage()
            .persistent()
            .get(&DataKey::Rule(owner.clone()))
            .expect("no split rule found");

        rule.is_active = false;
        env.storage().persistent().set(&DataKey::Rule(owner), &rule);
        true
    }
}

#[cfg(test)]
mod test;
