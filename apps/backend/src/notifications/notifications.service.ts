import { Injectable } from '@nestjs/common';
import { EmailService } from './email.service';
import { SmsService } from './sms.service';

@Injectable()
export class NotificationsService {
  constructor(
    private emailService: EmailService,
    private smsService: SmsService,
  ) {}

  async sendOtp(email: string, phone: string, code: string) {
    const promises = [];

    if (email) {
      promises.push(
        this.emailService.sendEmail(
          email,
          'Verify Your Account',
          `Your verification code is: ${code}`,
        ),
      );
    }

    if (phone) {
      promises.push(
        this.smsService.sendSms(phone, `Your verification code is: ${code}`),
      );
    }

    await Promise.all(promises);
  }

  async sendAppointmentCreated(appointment: any) {
    const message = `Appointment created for ${new Date(appointment.scheduledAt).toLocaleString()}`;
    
    await Promise.all([
      this.emailService.sendEmail(appointment.patient.email, 'Appointment Created', message),
      this.emailService.sendEmail(appointment.doctor.user.email, 'New Appointment Request', message),
    ]);
  }

  async sendAppointmentConfirmed(appointment: any) {
    const message = `Your appointment has been confirmed for ${new Date(appointment.scheduledAt).toLocaleString()}`;
    
    if (appointment.patient.email) {
      await this.emailService.sendEmail(appointment.patient.email, 'Appointment Confirmed', message);
    }
  }

  async sendAppointmentRejected(appointment: any) {
    const message = `Your appointment has been rejected`;
    
    if (appointment.patient.email) {
      await this.emailService.sendEmail(appointment.patient.email, 'Appointment Rejected', message);
    }
  }

  async sendAppointmentCancelled(appointment: any) {
    const message = `Appointment cancelled`;
    
    const promises = [];
    if (appointment.patient.email) {
      promises.push(this.emailService.sendEmail(appointment.patient.email, 'Appointment Cancelled', message));
    }
    if (appointment.doctor.user.email) {
      promises.push(this.emailService.sendEmail(appointment.doctor.user.email, 'Appointment Cancelled', message));
    }
    
    await Promise.all(promises);
  }

  async sendAppointmentCompleted(appointment: any) {
    const message = `Your appointment has been completed. Please leave a review!`;
    
    if (appointment.patient.email) {
      await this.emailService.sendEmail(appointment.patient.email, 'Appointment Completed', message);
    }
  }
}
