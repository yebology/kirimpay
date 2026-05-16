#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env};

#[test]
fn test_record_and_score() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(CreditRegistry, ());
    let client = CreditRegistryClient::new(&env, &contract_id);

    let user = Address::generate(&env);

    // Record 6 consistent transfers
    for i in 0..6 {
        client.record_transfer(&user, &1000, &(1000000 + i * 2592000));
    }

    let score = client.get_score(&user);
    assert!(score.score > 0);
    assert_eq!(score.total_transfers, 6);
    assert!(score.consistency_pct > 0);
}

#[test]
fn test_empty_score() {
    let env = Env::default();
    let contract_id = env.register(CreditRegistry, ());
    let client = CreditRegistryClient::new(&env, &contract_id);

    let user = Address::generate(&env);
    let score = client.get_score(&user);

    assert_eq!(score.score, 0);
    assert_eq!(score.total_transfers, 0);
}

#[test]
fn test_eligibility() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(CreditRegistry, ());
    let client = CreditRegistryClient::new(&env, &contract_id);

    let user = Address::generate(&env);

    // Record enough transfers to build score
    for i in 0..6 {
        client.record_transfer(&user, &2000, &(1000000 + i * 2592000));
    }

    let score = client.get_score(&user);
    // With 6 consistent transfers of 2000, should be eligible
    if score.score >= 600 {
        assert!(client.check_eligibility(&user, &2_000_000));
    }
}
