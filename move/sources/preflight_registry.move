/// SPDX-License-Identifier: MIT
/// SKVerity Stateless Pre-Settlement Compliance Attestation Registry for Aptos Move 2 Agents
module skverity::preflight_registry {
    use std::signer;
    use std::vector;
    use aptos_framework::event;
    use aptos_framework::timestamp;

    #[event]
    struct PreflightAttested has drop, store {
        attester: address,
        target_account: address,
        fa_metadata: address,
        allowed: bool,
        evidence_sha256: vector<u8>,
        timestamp_secs: u64,
    }

    struct RegistryStats has key {
        total_attestations: u64,
        last_evidence_sha256: vector<u8>,
    }

    const E_INVALID_SHA256_LENGTH: u64 = 1;

    public entry fun initialize(admin: &signer) {
        let addr = signer::address_of(admin);
        if (!exists<RegistryStats>(addr)) {
            move_to(admin, RegistryStats {
                total_attestations: 0,
                last_evidence_sha256: vector::empty<u8>(),
            });
        };
    }

    public entry fun attest_preflight(
        attester: &signer,
        registry_owner: address,
        target_account: address,
        fa_metadata: address,
        allowed: bool,
        evidence_sha256: vector<u8>,
    ) acquires RegistryStats {
        assert!(vector::length(&evidence_sha256) == 32, E_INVALID_SHA256_LENGTH);
        if (exists<RegistryStats>(registry_owner)) {
            let stats = borrow_global_mut<RegistryStats>(registry_owner);
            stats.total_attestations = stats.total_attestations + 1;
            stats.last_evidence_sha256 = evidence_sha256;
        };
        event::emit(PreflightAttested {
            attester: signer::address_of(attester),
            target_account,
            fa_metadata,
            allowed,
            evidence_sha256,
            timestamp_secs: timestamp::now_seconds(),
        });
    }
}
