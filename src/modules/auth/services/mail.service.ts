import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465, // SSL
      secure: true,
      auth: {
        user: process.env.GMAIL_USER, // tu correo Gmail
        pass: process.env.GMAIL_PASS, // contraseña o App Password
      },
    });
  }

  async sendResetPasswordEmail(to: string, token: string) {
    try {
      const url = `${process.env.FRONTEND_URL}/auth/reset-password?token=${token}`;
      await this.transporter.sendMail({
        from: `"Soporte" <${process.env.GMAIL_USER}>`,
        to,
        subject: 'Restablecer contraseña',
        html: `
        <p>Has solicitado restablecer tu contraseña.</p>
        <p>
          <a href="${url}">Restablecer contraseña</a>
        </p>
        <p>Este enlace expirará en 15 minutos.</p>
      `,
      });
    } catch (error) {
      console.error('Error sending email:', error);
      throw new InternalServerErrorException(
        'No se pudo enviar el correo de recuperación',
      );
    }
  }
}
