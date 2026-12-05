import { Injectable, Logger } from '@nestjs/common';
import nodemailer, { type Transporter } from 'nodemailer';
import { AppError } from '../../common/errors.js';
import { ConfigService } from '../../config/config.service.js';
import type { ContactInput } from './contact.schemas.js';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);
  private transport?: Transporter;

  constructor(private readonly config: ConfigService) {}

  private getTransport(): Transporter | undefined {
    const pass = this.config.get('CONTACT_SMTP_PASS');
    if (!pass) return undefined;
    this.transport ??= nodemailer.createTransport({
      host: this.config.get('CONTACT_SMTP_HOST'),
      port: this.config.get('CONTACT_SMTP_PORT'),
      secure: this.config.get('CONTACT_SMTP_SECURE'),
      auth: { user: this.config.get('CONTACT_SMTP_USER'), pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    return this.transport;
  }

  async send(input: ContactInput, ip: string): Promise<void> {
    if (input.website) return;
    const transport = this.getTransport();
    if (!transport) {
      this.logger.warn('Contact form submission rejected: CONTACT_SMTP_PASS is not set');
      throw new AppError('CONTACT_DISABLED', 'Contact form is not configured', 503);
    }
    const subject = `[Velvet Pitch contact] ${input.subject || `Message from ${input.name}`}`.slice(0, 200);
    const role = input.role ?? 'unspecified';
    const text = `Name: ${input.name}\nEmail: ${input.email}\nRole: ${role}\nIP: ${ip}\n\n${input.message}`;
    const html = `<p><b>Name:</b> ${esc(input.name)}<br><b>Email:</b> ${esc(input.email)}<br><b>Role:</b> ${esc(role)}<br><b>IP:</b> ${esc(ip)}</p><p style="white-space:pre-wrap">${esc(input.message)}</p>`;
    try {
      await transport.sendMail({
        from: this.config.get('CONTACT_FROM'),
        to: this.config.get('CONTACT_TO') || this.config.get('CONTACT_SMTP_USER'),
        replyTo: input.email,
        subject,
        text,
        html,
      });
    } catch (err) {
      this.logger.error(`Contact mail failed: ${(err as Error).message}`);
      throw new AppError('CONTACT_SEND_FAILED', 'Could not send message', 503);
    }
  }
}
