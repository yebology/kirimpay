#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env};

#[test]
#[should_panic(expected = "unauthorized: only agent or owner can release")]
fn test_unauthorized_release() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(AgenticEscrow, ());
    let client = AgenticEscrowClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let agent = Address::generate(&env);
    let split_contract = Address::generate(&env);
    let token = Address::generate(&env);
    let attacker = Address::generate(&env);

    // Note: deposit would fail without actual token, but we test the release auth check
    // In a full test, we'd mock the token contract
    client.release(&attacker, &0);
}

#[test]
#[should_panic(expected = "escrow not found")]
fn test_release_nonexistent() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(AgenticEscrow, ());
    let client = AgenticEscrowClient::new(&env, &contract_id);

    let agent = Address::generate(&env);
    client.release(&agent, &999);
}
