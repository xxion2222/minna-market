export interface PushNotificationPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  tag?: string;
  data?: Record<string, string>;
}

export interface SMSPayload {
  phoneNumber: string;
  message: string;
  senderId?: string;
}

export class NotificationService {
  static async sendPush(
    _userId: string,
    _payload: PushNotificationPayload
  ): Promise<{ success: boolean; messageId?: string }> {
    throw new Error('sendPush() not implemented');
  }

  static async sendSMS(_payload: SMSPayload): Promise<{
    success: boolean;
    messageId?: string;
  }> {
    throw new Error('sendSMS() not implemented');
  }

  static async sendBulkSMS(
    _payloads: SMSPayload[]
  ): Promise<{ success: boolean; sent: number; failed: number }> {
    throw new Error('sendBulkSMS() not implemented');
  }
}
