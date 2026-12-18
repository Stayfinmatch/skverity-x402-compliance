// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title PreflightAttestationRegistry
/// @notice Stateless, non-custodial attestation registry recording SHA-256 pre-settlement
///         compliance receipts before AI agents sign stablecoin transfers on Avalanche C-Chain (43114).
contract PreflightAttestationRegistry {
    uint256 public totalAttestations;
    bytes32 public lastEvidenceHash;

    event PreflightAttested(
        address indexed attester,
        address indexed wallet,
        uint256 attestationId,
        address token,
        bool allowed,
        bytes32 evidenceHash
    );

    function attestPreflight(
        address wallet,
        address token,
        bool allowed,
        bytes32 evidenceHash
    ) external returns (uint256 attestationId) {
        unchecked {
            attestationId = ++totalAttestations;
        }
        lastEvidenceHash = evidenceHash;
        emit PreflightAttested(msg.sender, wallet, attestationId, token, allowed, evidenceHash);
    }
}
