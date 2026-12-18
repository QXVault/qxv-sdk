import { describe, it, expect } from 'vitest';
import { NfcPayment, Onramp, Offramp } from '../src/fiat/index.js';

const cfg = { fiatGatewayUrl: 'http://localhost:8083' };

describe('NfcPayment', () => {
  const nfc = new NfcPayment(cfg);

  it('issueCard throws not implemented', async () => {
    await expect(nfc.issueCard()).rejects.toThrow('issueCard() not implemented');
  });

  it('freezeCard throws not implemented', async () => {
    await expect(nfc.freezeCard('card-1')).rejects.toThrow('freezeCard() not implemented');
  });

  it('getTransactions throws not implemented', async () => {
    await expect(nfc.getTransactions()).rejects.toThrow('getTransactions() not implemented');
  });
});

describe('Onramp', () => {
  const onramp = new Onramp(cfg);

  it('createSession throws not implemented', async () => {
    await expect(onramp.createSession({ amountFiat: '100', currency: 'USD' }))
      .rejects.toThrow('createSession() not implemented');
  });

  it('waitForCompletion throws not implemented', async () => {
    await expect(onramp.waitForCompletion('sess-1'))
      .rejects.toThrow('waitForCompletion() not implemented');
  });
});

describe('Offramp', () => {
  const offramp = new Offramp(cfg);

  it('createRequest throws not implemented', async () => {
    await expect(offramp.createRequest({
      partner: 'moonpay',
      qxv_amount: '1000000000000000000',
      currency: 'USD',
      destination_type: 'card',
      destination_token: 'tok-1',
      biometric_attestation: {
        device_id: '0x' + '00'.repeat(32) as `0x${string}`,
        nonce: '0x' + '00'.repeat(32) as `0x${string}`,
        timestamp: 1700000000,
        hmac: '0x' + '00'.repeat(32) as `0x${string}`,
      },
    })).rejects.toThrow('createRequest() not implemented');
  });

  it('waitForCompletion throws not implemented', async () => {
    await expect(offramp.waitForCompletion('req-1'))
      .rejects.toThrow('waitForCompletion() not implemented');
  });
});
