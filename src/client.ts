import type {
  QxvClientConfig,
  Transaction,
  TxResult,
  BiometricAttestation,
  BalanceInfo,
  Hex,
} from './types/index.js';
import type { PqcSigner } from './crypto/index.js';
import type { BiometricProvider } from './biometric.js';
import { NotImplementedSigner } from './crypto/index.js';
import { BrowserBridgeBiometric } from './biometric.js';

/**
 * QxvClient — high-level client for QXV network.
 *
 * Responsibilities:
 * - compose transactions (TransactionBuilder)
 * - sign with PQC (via PqcSigner — ML-DSA / Falcon)
 * - confirm with L2 biometric (via BiometricProvider — TPM / Secure Enclave)
 * - submit via RPC
 */
export class QxvClient {
  readonly rpcUrl: string;
  readonly config: QxvClientConfig;
  private signer: PqcSigner;
  private biometric: BiometricProvider;

  constructor(
    config: QxvClientConfig,
    signer: PqcSigner = new NotImplementedSigner(),
    biometric: BiometricProvider = new BrowserBridgeBiometric(),
  ) {
    this.rpcUrl = config.rpcUrl;
    this.config = config;
    this.signer = signer;
    this.biometric = biometric;
  }

  /** Build a new transaction (unsigned). */
  async buildTransaction(params: {
    from: Transaction['from'];
    to: Transaction['to'];
    amount: string;
    token: Transaction['token'];
    nonce: number;
    sig_scheme?: Transaction['sig_scheme'];
  }): Promise<Transaction> {
    return {
      version: 2,
      from: params.from,
      to: params.to,
      amount: params.amount,
      token: params.token,
      nonce: params.nonce,
      timestamp: Math.floor(Date.now() / 1000),
      sig_scheme: params.sig_scheme ?? 'PQC',
    };
  }

  /** Confirm transaction via L2 biometric (TPM / Secure Enclave). */
  async confirmWithBiometric(tx: Transaction): Promise<BiometricAttestation> {
    return this.biometric.attest(tx);
  }

  /** Sign transaction with PQC (ML-DSA / Falcon). */
  async sign(tx: Transaction): Promise<Transaction> {
    const pubkey = await this.signer.pubkey();
    const payload = JSON.stringify({ ...tx, pqc_sig: undefined, classic_sig: undefined }) as Hex;
    const sig = await this.signer.sign(pubkey, payload);
    return { ...tx, pqc_sig: sig };
  }

  /** Send transaction: sign -> confirm -> submit. */
  async sendTransaction(tx: Transaction): Promise<TxResult> {
    const signed = await this.sign(tx);
    const attested: Transaction = {
      ...signed,
      biometric_attestation: await this.confirmWithBiometric(signed),
    };
    return this.submit(attested);
  }

  /** Submit to RPC. Placeholder — real implementation via fetch/viem. */
  async submit(_tx: Transaction): Promise<TxResult> {
    throw new Error('submit() not implemented: integrate RPC endpoint');
  }

  /** Get balance for an identity. */
  async getBalance(_identity: Transaction['from'], _asset: string): Promise<BalanceInfo> {
    throw new Error('getBalance() not implemented: integrate RPC endpoint');
  }
}
