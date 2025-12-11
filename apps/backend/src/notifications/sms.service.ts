import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as twilio from 'twilio';

@Injectable()
export class SmsService {
  private client: twilio.Twilio;
  private fromNumber: string;

  constructor(private configService: ConfigService) {
    const accountSid = this.configService.get('TWILIO_ACCOUNT_SID');
    const authToken = this.configService.get('TWILIO_AUTH_TOKEN');
    
    if (accountSid && authToken) {
      this.client = twilio(accountSid, authToken);
      this.fromNumber = this.configService.get('TWILIO_PHONE_NUMBER');
    }
  }

  async sendSms(to: string, message: string) {
    if (!this.client) {
      console.log('SMS service not configured');
      return;
    }

    try {
      await this.client.messages.create({
        body: message,
        from: this.fromNumber,
        to,
      });
    } catch (error) {
      console.error('SMS sending failed:', error);
    }
  }
}
