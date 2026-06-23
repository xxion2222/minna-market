export interface PaymentRequest {
  amount: number;
  currency: string;
  reference: string;
  email: string;
  metadata?: Record<string, any>;
}

export interface PaymentResponse {
  status: 'success' | 'pending' | 'failed';
  reference: string;
  amount: number;
  message?: string;
}

export interface VerifyPaymentParams {
  reference: string;
}

export class PaymentService {
  static async initialize(
    _request: PaymentRequest
  ): Promise<{ authorizationUrl: string }> {
    throw new Error('initialize() not implemented');
  }

  static async verify(_params: VerifyPaymentParams): Promise<PaymentResponse> {
    throw new Error('verify() not implemented');
  }

  static async refund(
    _reference: string,
    _amount?: number
  ): Promise<PaymentResponse> {
    throw new Error('refund() not implemented');
  }
}
