import type { Hex, H256 } from '../types/index.js';

export type FiatCurrency = 'USD' | 'EUR' | 'RUB' | 'KZT' | 'AED' | 'GBP';
export type Partner = 'moonpay' | 'transak' | 'ramp' | 'wirex' | 'solaris' | 'marqeta' | 'railsr';

// ---- NFC ----

export interface NfcAuthorizationRequest {
  transaction_id: string;
  card_token: string;
  merchant: string;
  amount_fiat: string;
  currency: FiatCurrency;
  timestamp: number;
  signature: Hex;
}

export type NfcDeclineReason =
  | 'KYC_REQUIRED'
  | 'LIMIT_EXCEEDED'
  | 'FRAUD_SUSPECTED'
  | 'INSUFFICIENT_FUNDS'
  | 'RATE_UNAVAILABLE';

export interface NfcAuthorizationResponse {
  status: 'approved' | 'declined' | 'challenge_3ds';
  reason?: NfcDeclineReason;
  tx_hash?: H256;
}

export interface Card {
  id: string;
  card_token: string;
  partner: Partner;
  partner_card_id: string;
  status: 'active' | 'frozen' | 'closed';
  created_at: number;
}

export interface NfcTx {
  transaction_id: string;
  user_name: string;
  card_id: string;
  merchant: string;
  amount_fiat: string;
  currency: FiatCurrency;
  qxv_amount: string;
  rate: string;
  status: 'approved' | 'declined' | 'settled';
  decline_reason?: NfcDeclineReason;
  qxv_tx_hash?: H256;
  created_at: number;
}

// ---- On-ramp ----

export interface OnrampSession {
  session_id: string;
  partner: Partner;
  amount_fiat: string;
  currency: FiatCurrency;
  qxv_amount?: string;
  status: 'pending' | 'completed' | 'failed';
  partner_url: string;
  qxv_tx_hash?: H256;
  created_at: number;
  completed_at?: number;
}

export interface OnrampResult {
  session_id: string;
  status: OnrampSession['status'];
  qxv_amount?: string;
  qxv_tx_hash?: H256;
}

// ---- Off-ramp ----

export interface OfframpRequest {
  partner: Partner;
  qxv_amount: string;
  currency: FiatCurrency;
  destination_type: 'card' | 'bank_account';
  destination_token: string;
  biometric_attestation: {
    device_id: H256;
    nonce: H256;
    timestamp: number;
    hmac: H256;
  };
}

export interface OfframpResult {
  request_id: string;
  net_fiat: string;
  eta: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  qxv_tx_hash?: H256;
  payout_ref?: string;
}

// ---- Client config ----

export interface FiatClientConfig {
  fiatGatewayUrl: string;
}
