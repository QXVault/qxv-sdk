// QXV Transaction types — mirrors transaction-format.md (19 fields)
export type Hex = `0x${string}`;
export type H256 = Hex;
export type Identity = { kind: 'name'; value: string } | { kind: 'address'; value: Hex };
export type TokenRef = { type: 'QXV' } | { type: 'wQXV'; id: H256 } | { type: 'QC20'; address: Hex };
export type SigScheme = 'Classic' | 'PQC' | 'Hybrid';

export interface Transaction {
  version: 2;
  from: Identity;
  to: Identity;
  amount: string; // u128 as decimal string
  token: TokenRef;
  nonce: number;
  timestamp: number;
  sig_scheme: SigScheme;
  pqc_sig?: Hex;
  classic_sig?: Hex;
  commitment?: H256;
  merkle_path?: H256[];
  reveal_epoch?: number;
  policy_hash?: H256;
  policy_quorum_signatures?: Hex[];
  policy_min_threshold?: number;
  agent_id?: H256;
  memo?: string;
  stark_proof?: Hex;
  biometric_attestation?: BiometricAttestation;
}

export interface BiometricAttestation {
  device_id: H256;
  nonce: H256;
  timestamp: number;
  hmac: H256;
}

export interface TxResult {
  tx_hash: H256;
  block_number?: number;
  status: 'pending' | 'confirmed' | 'failed';
}

export interface QxvClientConfig {
  rpcUrl: string;
  nameRegistryAddress?: Hex;
  commitmentsAddress?: Hex;
  policyRegistryAddress?: Hex;
  chainId?: number;
}

export interface BalanceInfo {
  asset: string;
  amount: string;
}
