#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_initialize_and_metadata() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(MockToken, ());
    let client = MockTokenClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    client.initialize(
        &String::from_str(&env, "kUSDC"),
        &String::from_str(&env, "kUSDC"),
        &7,
        &admin,
    );

    assert_eq!(client.name(), String::from_str(&env, "kUSDC"));
    assert_eq!(client.symbol(), String::from_str(&env, "kUSDC"));
    assert_eq!(client.decimals(), 7);
    assert_eq!(client.total_supply(), 0);
}

#[test]
fn test_mint_and_balance() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(MockToken, ());
    let client = MockTokenClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);

    client.initialize(
        &String::from_str(&env, "kUSDC"),
        &String::from_str(&env, "kUSDC"),
        &7,
        &admin,
    );

    // Mint 1000 tokens
    client.mint(&user, &1000_0000000); // 1000 with 7 decimals

    assert_eq!(client.balance(&user), 1000_0000000);
    assert_eq!(client.total_supply(), 1000_0000000);
}

#[test]
fn test_transfer() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(MockToken, ());
    let client = MockTokenClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let alice = Address::generate(&env);
    let bob = Address::generate(&env);

    client.initialize(
        &String::from_str(&env, "kIDRX"),
        &String::from_str(&env, "kIDRX"),
        &7,
        &admin,
    );

    // Mint to alice
    client.mint(&alice, &5000_0000000);

    // Transfer from alice to bob
    client.transfer(&alice, &bob, &2000_0000000);

    assert_eq!(client.balance(&alice), 3000_0000000);
    assert_eq!(client.balance(&bob), 2000_0000000);
    assert_eq!(client.total_supply(), 5000_0000000); // supply unchanged
}

#[test]
#[should_panic(expected = "insufficient balance")]
fn test_transfer_insufficient() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(MockToken, ());
    let client = MockTokenClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let alice = Address::generate(&env);
    let bob = Address::generate(&env);

    client.initialize(
        &String::from_str(&env, "kUSDC"),
        &String::from_str(&env, "kUSDC"),
        &7,
        &admin,
    );

    client.mint(&alice, &100);
    client.transfer(&alice, &bob, &200); // should panic
}

#[test]
fn test_burn() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(MockToken, ());
    let client = MockTokenClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);

    client.initialize(
        &String::from_str(&env, "kIDRX"),
        &String::from_str(&env, "kIDRX"),
        &7,
        &admin,
    );

    client.mint(&user, &1000);
    client.burn(&user, &400);

    assert_eq!(client.balance(&user), 600);
    assert_eq!(client.total_supply(), 600);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_double_initialize() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(MockToken, ());
    let client = MockTokenClient::new(&env, &contract_id);

    let admin = Address::generate(&env);

    client.initialize(
        &String::from_str(&env, "kUSDC"),
        &String::from_str(&env, "kUSDC"),
        &7,
        &admin,
    );

    // Second initialize should panic
    client.initialize(
        &String::from_str(&env, "kUSDC2"),
        &String::from_str(&env, "kUSDC2"),
        &7,
        &admin,
    );
}
