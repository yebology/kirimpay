#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, vec, Address, Env, String};

#[test]
fn test_create_rule() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(SplitContract, ());
    let client = SplitContractClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let wife = Address::generate(&env);
    let savings = Address::generate(&env);

    let recipients = vec![
        &env,
        Recipient {
            address: wife.clone(),
            percentage: 7000, // 70%
            label: String::from_str(&env, "wife"),
        },
        Recipient {
            address: savings.clone(),
            percentage: 3000, // 30%
            label: String::from_str(&env, "savings"),
        },
    ];

    let result = client.create_rule(&owner, &recipients);
    assert!(result);

    let rule = client.get_rule(&owner);
    assert!(rule.is_active);
    assert_eq!(rule.recipients.len(), 2);
}

#[test]
#[should_panic(expected = "percentages must sum to 10000")]
fn test_create_rule_invalid_percentages() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(SplitContract, ());
    let client = SplitContractClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let wife = Address::generate(&env);

    let recipients = vec![
        &env,
        Recipient {
            address: wife,
            percentage: 5000, // Only 50% — should fail
            label: String::from_str(&env, "wife"),
        },
    ];

    client.create_rule(&owner, &recipients);
}

#[test]
fn test_deactivate_rule() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(SplitContract, ());
    let client = SplitContractClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let wife = Address::generate(&env);

    let recipients = vec![
        &env,
        Recipient {
            address: wife,
            percentage: 10000,
            label: String::from_str(&env, "wife"),
        },
    ];

    client.create_rule(&owner, &recipients);
    client.deactivate_rule(&owner);

    let rule = client.get_rule(&owner);
    assert!(!rule.is_active);
}
