import type { Hex } from '../types/index.js';

/**
 * PQC signing — placeholder.
 *
 * In production this delegates to ML-DSA / Falcon via WASM module.
 * For now it throws to force explicit integration.
 */
export interface PqcSigner {
  /** Returns signature bytes for the given message and public key. */
  sign(message: Hex, pubkey: Hex): Promise<Hex>;
  /** Returns public key derived from the signer's private key. */
  pubkey(): Promise<Hex>;
}

export class NotImplementedSigner implements PqcSigner {
  async sign(): Promise<Hex> {
    throw new Error('PqcSigner not implemented: integrate ML-DSA/Falcon WASM');
  }
  async pubkey(): Promise<Hex> {
    throw new Error('PqcSigner not implemented: integrate ML-DSA/Falcon WASM');
  }
}

/** Compute keccak256 hash (placeholder using @noble/hashes in production). */
export function hashTx(_payload: string): Hex {
  // Placeholder — real implementation uses keccak256 from viem or @noble/hashes
  return `0x${'0'.repeat(64)}` as Hex;
}
