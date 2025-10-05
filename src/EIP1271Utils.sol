// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC1271 {
    function isValidSignature(bytes32 hash, bytes memory signature) external view returns (bytes4 magicValue);
}

library EIP1271Utils {

    bytes4 internal constant MAGICVALUE = 0x1626ba7e;

    function verifySignature(
        address signerContract,
        bytes32 hash,
        bytes memory signature
    ) internal view returns (bool) {
        try IERC1271(signerContract).isValidSignature(hash, signature) returns (bytes4 value) {
            return value == MAGICVALUE;
        } catch {
            return false;
        }
    }
}
