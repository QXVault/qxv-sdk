import type { BiometricAttestation, Hex, Transaction } from './types/index.js';

/**
 * Biometric gate (L2) interface.
 *
 * Desktop: TPM 2.0 (Windows/Linux) or Secure Enclave (macOS).
 * Mobile: Secure Enclave (iOS) or StrongBox (Android).
 *
 * Returns a signed HMAC-SHA256 attestation (device_id, nonce, timestamp, hmac)
 * that proves physical presence without leaking biometrics.
 */
export interface BiometricProvider {
  isAvailable(): Promise<boolean>;
  attest(tx: Transaction): Promise<BiometricAttestation>;
}

/**
 * Default provider for Node.js / test environments.
 * In production: replace with Tauri invoke / Flutter method channel.
 */
export class BrowserBridgeBiometric implements BiometricProvider {
  async isAvailable(): Promise<boolean> {
    return false;
  }

  async attest(_tx: Transaction): Promise<BiometricAttestation> {
    throw new Error('BiometricProvider not implemented: bridge to Tauri/Flutter');
  }
}

/** Convert @name to a hex hash (keccak256(name)). Placeholder. */
export function nameToHash(name: string): Hex {
  const clean = name.replace(/^@/, '');
  // Placeholder — real implementation uses keccak256
  return `0x${clean.padEnd(64, '0')}` as Hex;
}
