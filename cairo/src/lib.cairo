// SPDX-License-Identifier: MIT
// SKVerity Starknet Pre-Settlement Compliance & Session-Key Guard (Cairo 2)

use starknet::ContractAddress;

#[starknet::interface]
pub trait ISkverityPreflightRegistry<TContractState> {
    fn attest_preflight(
        ref self: TContractState,
        target_account: ContractAddress,
        token: ContractAddress,
        allowed: bool,
        evidence_sha256_low: u128,
        evidence_sha256_high: u128,
    ) -> u64;
    fn is_counterparty_cleared(self: @TContractState, target_account: ContractAddress) -> bool;
    fn get_total_attestations(self: @TContractState) -> u64;
}

#[starknet::contract]
pub mod StarknetPreflightRegistry {
    use starknet::{ContractAddress, get_caller_address, get_block_timestamp};
    use starknet::storage::{
        Map, StoragePathEntry, StoragePointerReadAccess, StoragePointerWriteAccess,
    };

    #[storage]
    struct Storage {
        total_attestations: u64,
        cleared_accounts: Map<ContractAddress, bool>,
        last_checked_at: Map<ContractAddress, u64>,
    }

    #[event]
    #[derive(Drop, starknet::Event)]
    pub enum Event {
        PreflightAttested: PreflightAttested,
    }

    #[derive(Drop, starknet::Event)]
    pub struct PreflightAttested {
        #[key]
        pub attester: ContractAddress,
        #[key]
        pub target_account: ContractAddress,
        pub attestation_id: u64,
        pub token: ContractAddress,
        pub allowed: bool,
        pub evidence_sha256_low: u128,
        pub evidence_sha256_high: u128,
        pub timestamp: u64,
    }

    #[abi(embed_v0)]
    impl SkverityPreflightRegistryImpl of super::ISkverityPreflightRegistry<ContractState> {
        fn attest_preflight(
            ref self: ContractState,
            target_account: ContractAddress,
            token: ContractAddress,
            allowed: bool,
            evidence_sha256_low: u128,
            evidence_sha256_high: u128,
        ) -> u64 {
            let caller = get_caller_address();
            let now = get_block_timestamp();
            let next_id = self.total_attestations.read() + 1_u64;
            self.total_attestations.write(next_id);
            self.cleared_accounts.entry(target_account).write(allowed);
            self.last_checked_at.entry(target_account).write(now);

            self.emit(
                PreflightAttested {
                    attester: caller,
                    target_account,
                    attestation_id: next_id,
                    token,
                    allowed,
                    evidence_sha256_low,
                    evidence_sha256_high,
                    timestamp: now,
                }
            );
            next_id
        }

        fn is_counterparty_cleared(self: @ContractState, target_account: ContractAddress) -> bool {
            self.cleared_accounts.entry(target_account).read()
        }

        fn get_total_attestations(self: @ContractState) -> u64 {
            self.total_attestations.read()
        }
    }
}
