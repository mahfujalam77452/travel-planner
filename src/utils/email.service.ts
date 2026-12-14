import nodemailer from 'nodemailer';
import { env } from '../config/environment';

export interface EmailService {
  send(to: string, subject: string, text: string): Promise<void>;
}

export class SmtpEmailService implements EmailService {
  private transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: { user: env.smtp.user, pass: env.smtp.pass },
  });

  async send(to: string, subject: string, text: string) {

    console.log('Email Simulation');
    console.log({ to, subject, text });
    
    await this.transporter.sendMail({ from: env.smtp.from, to, subject, text });
  }
}