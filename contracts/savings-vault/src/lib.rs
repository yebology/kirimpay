#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env};

/// Savings vault configuration per user.
#[contracttype]
#[derive(Clone)]
pub struct VaultConfig {
    pub owner: Address,
    pub token: Address,
    pub balance: i128,
    pub target_amount: i128,
    pub lock_until: u64,      // unix timestamp
    pub yield_enabled: bool,
    pub created_at: u64,
}

/// Storage keys.
#[contracttype]
pub enum DataKey {
    Vault(Address), // owner -> VaultConfig
}

#[contract]
pub struct SavingsVault;

#[contractimpl]
impl SavingsVault {
    /// Create a savings vault with a goal and time-lock.
    pub fn set_goal(
        env: Env,
        owner: Address,
        token: Address,
        target_amount: i128,
        lock_until: u64,
    ) -> bool {
        owner.require_auth();
        assert!(target_amount > 0, "target must be positive");
        assert!(
            lock_until > env.ledger().timestamp(),
            "lock_until must be in the future"
        );

        let vault = VaultConfig {
            owner: owner.clone(),
            token,
            balance: 0,
            target_amount,
            lock_until,
            yield_enabled: false,
            created_at: env.ledger().timestamp(),
        };

        env.storage().persistent().set(&DataKey::Vault(owner), &vault);
        true
    }

    /// Deposit tokens into the savings vault.
    /// Called by the split contract or directly by the user.
    pub fn deposit(env: Env, owner: Address, amount: i128) -> bool {
        owner.require_auth();
        assert!(amount > 0, "amount must be positive");

        let mut vault: VaultConfig = env
            .storage()
            .persistent()
            .get(&DataKey::Vault(owner.clone()))
            .expect("no vault found");

        // Transfer tokens from owner to this contract
        let token_client = token::Client::new(&env, &vault.token);
        token_client.transfer(&owner, &env.current_contract_address(), &amount);

        vault.balance += amount;
        env.storage()
            .persistent()
            .set(&DataKey::Vault(owner), &vault);
        true
    }

    /// Withdraw from vault. Only allowed if time-lock has expired.
    pub fn withdraw(env: Env, owner: Address, amount: i128) -> bool {
        owner.require_auth();
        assert!(amount > 0, "amount must be positive");

        let mut vault: VaultConfig = env
            .storage()
            .persistent()
            .get(&DataKey::Vault(owner.clone()))
            .expect("no vault found");

        // Check time-lock
        assert!(
            env.ledger().timestamp() >= vault.lock_until,
            "vault is still locked"
        );
        assert!(amount <= vault.balance, "insufficient vault balance");

        // Transfer tokens back to owner
        let token_client = token::Client::new(&env, &vault.token);
        token_client.transfer(&env.current_contract_address(), &owner, &amount);

        vault.balance -= amount;
        env.storage()
            .persistent()
            .set(&DataKey::Vault(owner), &vault);
        true
    }

    /// Enable yield generation via Blend Protocol (placeholder).
    pub fn enable_yield(env: Env, owner: Address) -> bool {
        owner.require_auth();

        let mut vault: VaultConfig = env
            .storage()
            .persistent()
            .get(&DataKey::Vault(owner.clone()))
            .expect("no vault found");

        vault.yield_enabled = true;
        env.storage()
            .persistent()
            .set(&DataKey::Vault(owner), &vault);

        // TODO: Deposit to Blend lending pool for yield
        true
    }

    /// Get vault info for a user.
    pub fn get_vault(env: Env, owner: Address) -> VaultConfig {
        env.storage()
            .persistent()
            .get(&DataKey::Vault(owner))
            .expect("no vault found")
    }
}

#[cfg(test)]
mod test;
