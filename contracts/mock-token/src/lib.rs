#![no_std]

use soroban_sdk::{
    contract, contractimpl, contracttype, Address, Env, String,
};

/// Storage keys for token state.
#[contracttype]
pub enum DataKey {
    Balance(Address),
    Allowance(Address, Address),
    Admin,
    Name,
    Symbol,
    Decimals,
    TotalSupply,
}

#[contract]
pub struct MockToken;

#[contractimpl]
impl MockToken {
    /// Initialize the token with name, symbol, decimals, and admin.
    /// Call once after deployment.
    /// Example: initialize("kUSDC", "kUSDC", 7, admin_address)
    pub fn initialize(env: Env, name: String, symbol: String, decimals: u32, admin: Address) {
        assert!(
            !env.storage().persistent().has(&DataKey::Admin),
            "already initialized"
        );

        env.storage().persistent().set(&DataKey::Admin, &admin);
        env.storage().persistent().set(&DataKey::Name, &name);
        env.storage().persistent().set(&DataKey::Symbol, &symbol);
        env.storage().persistent().set(&DataKey::Decimals, &decimals);
        env.storage().persistent().set(&DataKey::TotalSupply, &0i128);
    }

    // -------------------------------------------------------------------------
    // Mint (public for hackathon — anyone can mint for testing)
    // -------------------------------------------------------------------------

    /// Mint tokens to any address. Open for hackathon demo.
    /// In production, this would be admin-only.
    pub fn mint(env: Env, to: Address, amount: i128) {
        assert!(amount > 0, "amount must be positive");

        let mut balance: i128 = env
            .storage()
            .persistent()
            .get(&DataKey::Balance(to.clone()))
            .unwrap_or(0);

        balance += amount;
        env.storage()
            .persistent()
            .set(&DataKey::Balance(to), &balance);

        let mut supply: i128 = env
            .storage()
            .persistent()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0);
        supply += amount;
        env.storage()
            .persistent()
            .set(&DataKey::TotalSupply, &supply);
    }

    // -------------------------------------------------------------------------
    // SEP-41 Token Interface (standard Soroban token functions)
    // -------------------------------------------------------------------------

    /// Get token balance for an address.
    pub fn balance(env: Env, id: Address) -> i128 {
        env.storage()
            .persistent()
            .get(&DataKey::Balance(id))
            .unwrap_or(0)
    }

    /// Transfer tokens from caller to recipient.
    pub fn transfer(env: Env, from: Address, to: Address, amount: i128) {
        from.require_auth();
        assert!(amount > 0, "amount must be positive");

        let mut from_balance: i128 = env
            .storage()
            .persistent()
            .get(&DataKey::Balance(from.clone()))
            .unwrap_or(0);

        assert!(from_balance >= amount, "insufficient balance");

        from_balance -= amount;
        env.storage()
            .persistent()
            .set(&DataKey::Balance(from), &from_balance);

        let mut to_balance: i128 = env
            .storage()
            .persistent()
            .get(&DataKey::Balance(to.clone()))
            .unwrap_or(0);

        to_balance += amount;
        env.storage()
            .persistent()
            .set(&DataKey::Balance(to), &to_balance);
    }

    /// Burn tokens from caller's balance.
    pub fn burn(env: Env, from: Address, amount: i128) {
        from.require_auth();
        assert!(amount > 0, "amount must be positive");

        let mut balance: i128 = env
            .storage()
            .persistent()
            .get(&DataKey::Balance(from.clone()))
            .unwrap_or(0);

        assert!(balance >= amount, "insufficient balance");

        balance -= amount;
        env.storage()
            .persistent()
            .set(&DataKey::Balance(from), &balance);

        let mut supply: i128 = env
            .storage()
            .persistent()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0);
        supply -= amount;
        env.storage()
            .persistent()
            .set(&DataKey::TotalSupply, &supply);
    }

    // -------------------------------------------------------------------------
    // Metadata
    // -------------------------------------------------------------------------

    pub fn name(env: Env) -> String {
        env.storage()
            .persistent()
            .get(&DataKey::Name)
            .unwrap_or(String::from_str(&env, "Mock Token"))
    }

    pub fn symbol(env: Env) -> String {
        env.storage()
            .persistent()
            .get(&DataKey::Symbol)
            .unwrap_or(String::from_str(&env, "MOCK"))
    }

    pub fn decimals(env: Env) -> u32 {
        env.storage()
            .persistent()
            .get(&DataKey::Decimals)
            .unwrap_or(7)
    }

    pub fn total_supply(env: Env) -> i128 {
        env.storage()
            .persistent()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0)
    }
}

#[cfg(test)]
mod test;
