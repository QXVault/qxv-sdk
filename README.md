# qxv-sdk

TypeScript SDK for **QXV — Quantum X Vault**: AI agents, dApps, wallets, fiat.

> PQC signatures, L2 biometric gate, commit-to-future, fiat (NFC / on-ramp / off-ramp).

## Install

~~~bash
npm install @qxv/sdk
~~~

## Quick start

~~~typescript
import { QxvClient, NfcPayment, Onramp, Offramp } from '@qxv/sdk';

const client = new QxvClient({ rpcUrl: 'http://localhost:9944' });

// 1. Build tx
const tx = await client.buildTransaction({
  from: { kind: 'name', value: 'alex' },
  to: { kind: 'name', value: 'bob' },
  amount: '1000000000000000000',  // 1 QXV (attoQXV)
  token: { type: 'QXV' },
  nonce: 1,
});

// 2. Sign (PQC: ML-DSA / Falcon)
const signed = await client.sign(tx);

// 3. Confirm with L2 biometric (TPM / Secure Enclave)
const att = await client.confirmWithBiometric(signed);

// 4. Submit
const result = await client.sendTransaction(signed);
~~~

## Modules

| Module | Status | Purpose |
|--------|--------|---------|
| `types` | ✅ Stable | Transaction (19 fields), Identity, TokenRef, SigScheme, BiometricAttestation |
| `crypto` | 🟡 Interface | `PqcSigner` (ML-DSA / Falcon WASM — to be integrated) |
| `biometric` | 🟡 Interface | `BiometricProvider` (TPM / Secure Enclave / StrongBox — to be integrated) |
| `QxvClient` | ✅ Working (stubs for RPC) | Build, sign, confirmWithBiometric, sendTransaction, getBalance |
| `fiat/NfcPayment` | 🟡 Interface | Issue card, freeze, NFC history (BIN sponsor: Wirex / Solaris / Marqeta) |
| `fiat/Onramp` | 🟡 Interface | Buy QXV (MoonPay / Transak / Ramp) |
| `fiat/Offramp` | 🟡 Interface | Sell QXV (MoonPay / Transak / Wirex + Escrow) |

**Legend:** ✅ Working · 🟡 Interface + stubs · 🔴 Planned

## Tests

~~~bash
npm test
~~~

**14 tests passed** (7 client + 7 fiat).

~~~bash
npm run build   # tsc -> dist/
~~~

## Architecture

### Transaction (19 fields)

Mirrors [qxv-docs/specs/transaction.json](https://github.com/QXVault/qxv-docs/blob/main/specs/transaction.json):

- `version` (u8, = 2)
- `from` / `to` (Identity: `@name` or hex address)
- `amount` (u128 as decimal string)
- `token` (QXV / wQXV / QC20)
- `nonce`, `timestamp`
- `sig_scheme` (Classic / PQC / Hybrid)
- `pqc_sig` / `classic_sig`
- `commitment`, `merkle_path`, `reveal_epoch` (commit-to-future)
- `policy_hash`, `policy_quorum_signatures`, `policy_min_threshold` (AI agent policy)
- `agent_id`, `memo`, `stark_proof`
- `biometric_attestation` (L2 HMAC-SHA256)

### Signature flow (3 layers)

| Layer | What | Where |
|-------|------|-------|
| L1 | Identity: who, how much | `@name` + phone + amount |
| L2 | Physical presence | Biometric / device password (TPM / Secure Enclave) |
| L3 | Explicit intent | Confirmation screen (voice / large amounts) |

**Voice is input, not authorization.** Every voice-initiated transaction requires L2 + L3.

### Biometric attestation

~~~typescript
interface BiometricAttestation {
  device_id: H256;  // device public key hash
  nonce: H256;      // single-use
  timestamp: number; // within 300s of tx.timestamp
  hmac: H256;       // HMAC-SHA256(device_key, nonce || tx_hash || timestamp)
}
~~~

Private keys and biometrics stay inside **Secure Enclave** (iOS) / **StrongBox** (Android) / **TPM 2.0** (Windows/Linux). Only HMAC leaves the device.

## Fiat

| Operation | Partner | Interface |
|-----------|---------|-----------|
| NFC payment | Wirex / Solaris / Marqeta | `NfcPayment` |
| Buy QXV | MoonPay / Transak / Ramp | `Onramp` |
| Sell QXV | MoonPay / Transak / Wirex + Escrow | `Offramp` |

All fiat operations go through **partner networks** — QXV is a technical layer, partner is a licensed layer.

## Status

🟡 **Stage 0–1 (Foundation + SDK interface).** Interfaces + stubs. Real RPC, PQC WASM, biometric bridge — Stage 2+.

## Docs

- Master document: [qxv-docs](https://github.com/QXVault/qxv-docs)
- Contracts: [qxv-contracts](https://github.com/QXVault/qxv-contracts)
- Formal verification: [qxv-formal](https://github.com/QXVault/qxv-formal)

## License

MIT (to be added at testnet stage).
