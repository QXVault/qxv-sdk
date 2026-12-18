import { describe, it, expect } from 'vitest';
import { QxvClient } from '../src/client.js';
import type { PqcSigner } from '../src/crypto/index.js';
import type { BiometricProvider } from '../src/biometric.js';
import type { BiometricAttestation, Hex, Transaction } from '../src/types/index.js';

const TEST_PUBKEY = ('0x' + '11'.repeat(32)) as Hex;
const TEST_SIG = ('0x' + 'aa'.repeat(64)) as Hex;
const TEST_HMAC = ('0x' + 'bb'.repeat(32)) as Hex;
const TEST_DEVICE = ('0x' + 'cc'.repeat(32)) as Hex;

const mockSigner: PqcSigner = {
  async sign(): Promise<Hex> { return TEST_SIG; },
  async pubkey(): Promise<Hex> { return TEST_PUBKEY; },
};

const mockBiometric: BiometricProvider = {
  async isAvailable(): Promise<boolean> { return true; },
  async attest(): Promise<BiometricAttestation> {
    return {
      device_id: TEST_DEVICE,
      nonce: ('0x' + 'dd'.repeat(32)) as Hex,
      timestamp: Math.floor(Date.now() / 1000),
      hmac: TEST_HMAC,
    };
  },
};

describe('QxvClient — build', () => {
  const client = new QxvClient(
    { rpcUrl: 'http://localhost:9944' },
    mockSigner,
    mockBiometric,
  );

  it('buildTransaction produces version 2 with PQC scheme', async () => {
    const tx = await client.buildTransaction({
      from: { kind: 'name', value: 'alex' },
      to: { kind: 'name', value: 'bob' },
      amount: '1000000000000000000',
      token: { type: 'QXV' },
      nonce: 1,
    });
    expect(tx.version).toBe(2);
    expect(tx.sig_scheme).toBe('PQC');
    expect(tx.amount).toBe('1000000000000000000');
    expect(tx.timestamp).toBeGreaterThan(0);
  });

  it('buildTransaction honors explicit sig_scheme', async () => {
    const tx = await client.buildTransaction({
      from: { kind: 'name', value: 'alex' },
      to: { kind: 'name', value: 'bob' },
      amount: '1',
      token: { type: 'QXV' },
      nonce: 1,
      sig_scheme: 'Hybrid',
    });
    expect(tx.sig_scheme).toBe('Hybrid');
  });

  it('sign attaches pqc_sig', async () => {
    const tx = await client.buildTransaction({
      from: { kind: 'name', value: 'alex' },
      to: { kind: 'name', value: 'bob' },
      amount: '1',
      token: { type: 'QXV' },
      nonce: 1,
    });
    const signed = await client.sign(tx);
    expect(signed.pqc_sig).toBe(TEST_SIG);
  });

  it('confirmWithBiometric returns attestation', async () => {
    const tx = await client.buildTransaction({
      from: { kind: 'name', value: 'alex' },
      to: { kind: 'name', value: 'bob' },
      amount: '1',
      token: { type: 'QXV' },
      nonce: 1,
    });
    const att = await client.confirmWithBiometric(tx);
    expect(att.device_id).toBe(TEST_DEVICE);
    expect(att.hmac).toBe(TEST_HMAC);
    expect(att.timestamp).toBeGreaterThan(0);
  });

  it('sendTransaction fails at submit (not implemented)', async () => {
    const tx = await client.buildTransaction({
      from: { kind: 'name', value: 'alex' },
      to: { kind: 'name', value: 'bob' },
      amount: '1',
      token: { type: 'QXV' },
      nonce: 1,
    });
    await expect(client.sendTransaction(tx)).rejects.toThrow('submit() not implemented');
  });

  it('getBalance fails (not implemented)', async () => {
    await expect(client.getBalance({ kind: 'name', value: 'alex' }, 'QXV')).rejects.toThrow('getBalance() not implemented');
  });

  it('default signer throws (NotImplementedSigner)', async () => {
    const c = new QxvClient({ rpcUrl: 'http://localhost:9944' });
    const tx = await c.buildTransaction({
      from: { kind: 'name', value: 'alex' },
      to: { kind: 'name', value: 'bob' },
      amount: '1',
      token: { type: 'QXV' },
      nonce: 1,
    });
    await expect(c.sign(tx)).rejects.toThrow('PqcSigner not implemented');
  });
});
