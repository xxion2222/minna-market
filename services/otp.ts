export interface SendOTPParams {
  phoneNumber: string;
  length?: number;
}

export interface VerifyOTPParams {
  phoneNumber: string;
  code: string;
}

export interface OTPResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export class OTPService {
  static async send(_params: SendOTPParams): Promise<OTPResponse> {
    throw new Error('send() not implemented');
  }

  static async verify(_params: VerifyOTPParams): Promise<OTPResponse> {
    throw new Error('verify() not implemented');
  }

  static async resend(_phoneNumber: string): Promise<OTPResponse> {
    throw new Error('resend() not implemented');
  }

  static async validateLength(_code: string, _length = 6): Promise<boolean> {
    return _code.length === _length && /^\d+$/.test(_code);
  }
}
