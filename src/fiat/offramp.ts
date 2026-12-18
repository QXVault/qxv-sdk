import type { FiatClientConfig, OfframpRequest, OfframpResult } from './types.js';

export class Offramp {
  constructor(private readonly config: FiatClientConfig) {}

  async createRequest(_req: OfframpRequest): Promise<OfframpResult> {
    throw new Error(`Offramp.createRequest() not implemented: POST ${this.config.fiatGatewayUrl}/offramp`);
  }

  async waitForCompletion(_requestId: string): Promise<OfframpResult> {
    throw new Error(`Offramp.waitForCompletion() not implemented: GET ${this.config.fiatGatewayUrl}/offramp/:id`);
  }
}
