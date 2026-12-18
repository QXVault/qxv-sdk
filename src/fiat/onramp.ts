import type { FiatClientConfig, FiatCurrency, OnrampSession, OnrampResult } from './types.js';

export class Onramp {
  constructor(private readonly config: FiatClientConfig) {}

  async createSession(_params: { amountFiat: string; currency: FiatCurrency }): Promise<OnrampSession> {
    throw new Error(`Onramp.createSession() not implemented: POST ${this.config.fiatGatewayUrl}/onramp/session`);
  }

  async waitForCompletion(_sessionId: string): Promise<OnrampResult> {
    throw new Error(`Onramp.waitForCompletion() not implemented: GET ${this.config.fiatGatewayUrl}/onramp/session/:id`);
  }
}
