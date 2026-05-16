#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env};

#[test]
fn test_set_goal() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(SavingsVault, ());
    let client = SavingsVaultClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let token = Address::generate(&env);

    let result = client.set_goal(&owner, &token, &10_000_000, &9999999999);
    assert!(result);

    let vault = client.get_vault(&owner);
    assert_eq!(vault.target_amount, 10_000_000);
    assert_eq!(vault.balance, 0);
    assert!(!vault.yield_enabled);
}

#[test]
#[should_panic(expected = "vault is still locked")]
fn test_withdraw_while_locked() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(SavingsVault, ());
    let client = SavingsVaultClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let token = Address::generate(&env);

    // Set goal with far-future lock
    client.set_goal(&owner, &token, &10_000_000, &9999999999);

    // Try to withdraw while locked — should panic
    client.withdraw(&owner, &1000);
}
