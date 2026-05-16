#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env};

/// Escrow configuration for agentic payments.
#[contracttype]
#[derive(Clone)]
pub struct EscrowConfig {
    pub owner: Address,
    pub agent: Address,
    pub split_contract: Address,
    pub token: Address,
    pub amount: i128,
    pub deadline: u64,       // unix timestamp — auto-release after this
    pub released: bool,
    pub cancelled: bool,
}

/// Storage keys.
#[contracttype]
pub enum DataKey {
    Escrow(u64),    // escrow_id -> EscrowConfig
    NextId,         // next escrow ID counter
}

#[contract]
pub struct AgenticEscrow;

#[contractimpl]
impl AgenticEscrow {
    /// Deposit funds into escrow for agent-managed transfer.
    /// Agent can only release to the pre-defined split contract.
    pub fn deposit(
        env: Env,
        owner: Address,
        agent: Address,
        split_contract: Address,
        token: Address,
        amount: i128,
        deadline: u64,
    ) -> u64 {
        owner.require_auth();
        assert!(amount > 0, "amount must be positive");
        assert!(
            deadline > env.ledger().timestamp(),
            "deadline must be in the future"
        );

        // Transfer tokens from owner to escrow contract
        let token_client = token::Client::new(&env, &token);
        token_client.transfer(&owner, &env.current_contract_address(), &amount);

        // Get next ID
        let escrow_id: u64 = env
            .storage()
            .persistent()
            .get(&DataKey::NextId)
            .unwrap_or(0);

        let config = EscrowConfig {
            owner,
            agent,
            split_contract,
            token,
            amount,
            deadline,
            released: false,
            cancelled: false,
        };

        env.storage()
            .persistent()
            .set(&DataKey::Escrow(escrow_id), &config);
        env.storage()
            .persistent()
            .set(&DataKey::NextId, &(escrow_id + 1));

        escrow_id
    }

    /// Agent triggers release when conditions are met (optimal rate).
    /// Funds go to the pre-defined split contract, NOT to an arbitrary address.
    pub fn release(env: Env, caller: Address, escrow_id: u64) -> bool {
        caller.require_auth();

        let mut config: EscrowConfig = env
            .storage()
            .persistent()
            .get(&DataKey::Escrow(escrow_id))
            .expect("escrow not found");

        assert!(!config.released, "already released");
        assert!(!config.cancelled, "escrow was cancelled");

        // Only agent or owner can release
        assert!(
            caller == config.agent || caller == config.owner,
            "unauthorized: only agent or owner can release"
        );

        // Check deadline hasn't passed (use force_release for that)
        assert!(
            env.ledger().timestamp() <= config.deadline,
            "deadline passed, use force_release"
        );

        // Transfer to split contract
        let token_client = token::Client::new(&env, &config.token);
        token_client.transfer(
            &env.current_contract_address(),
            &config.split_contract,
            &config.amount,
        );

        config.released = true;
        env.storage()
            .persistent()
            .set(&DataKey::Escrow(escrow_id), &config);
        true
    }

    /// Auto-release at deadline. Anyone can call after deadline passes.
    /// Ensures funds are never stuck permanently.
    pub fn force_release(env: Env, escrow_id: u64) -> bool {
        let mut config: EscrowConfig = env
            .storage()
            .persistent()
            .get(&DataKey::Escrow(escrow_id))
            .expect("escrow not found");

        assert!(!config.released, "already released");
        assert!(!config.cancelled, "escrow was cancelled");
        assert!(
            env.ledger().timestamp() > config.deadline,
            "deadline not yet reached"
        );

        // Transfer to split contract regardless of rate
        let token_client = token::Client::new(&env, &config.token);
        token_client.transfer(
            &env.current_contract_address(),
            &config.split_contract,
            &config.amount,
        );

        config.released = true;
        env.storage()
            .persistent()
            .set(&DataKey::Escrow(escrow_id), &config);
        true
    }

    /// Owner cancels escrow and withdraws funds (before release).
    pub fn cancel(env: Env, owner: Address, escrow_id: u64) -> bool {
        owner.require_auth();

        let mut config: EscrowConfig = env
            .storage()
            .persistent()
            .get(&DataKey::Escrow(escrow_id))
            .expect("escrow not found");

        assert!(owner == config.owner, "only owner can cancel");
        assert!(!config.released, "already released");
        assert!(!config.cancelled, "already cancelled");

        // Return funds to owner
        let token_client = token::Client::new(&env, &config.token);
        token_client.transfer(
            &env.current_contract_address(),
            &config.owner,
            &config.amount,
        );

        config.cancelled = true;
        env.storage()
            .persistent()
            .set(&DataKey::Escrow(escrow_id), &config);
        true
    }

    /// Get escrow info.
    pub fn get_escrow(env: Env, escrow_id: u64) -> EscrowConfig {
        env.storage()
            .persistent()
            .get(&DataKey::Escrow(escrow_id))
            .expect("escrow not found")
    }
}

#[cfg(test)]
mod test;
