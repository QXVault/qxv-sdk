import type { FiatClientConfig, Card, NfcTx } from './types.js';

export class NfcPayment {
  constructor(private readonly config: FiatClientConfig) {}

  async issueCard(): Promise<Card> {
    throw new Error(`NfcPayment.issueCard() not implemented: POST ${this.config.fiatGatewayUrl}/cards/issue`);
  }

  async freezeCard(_cardId: string): Promise<void> {
    throw new Error(`NfcPayment.freezeCard() not implemented: POST ${this.config.fiatGatewayUrl}/cards/freeze`);
  }

  async getTransactions(_limit: number = 50): Promise<NfcTx[]> {
    throw new Error(`NfcPayment.getTransactions() not implemented: GET ${this.config.fiatGatewayUrl}/nfc/tx`);
  }
}
