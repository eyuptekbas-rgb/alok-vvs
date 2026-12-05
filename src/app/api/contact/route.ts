import nodemailer from "nodemailer";
import { createContactHandler } from "@/lib/contact/handler";
import { checkContactRateLimit } from "@/lib/contact/rate-limit";
import { readSmtpConfig, smtpTransportOptions } from "@/lib/contact/smtp";

export const runtime = "nodejs";
// SMTP connect + STARTTLS + send stays well within this; the transport has its own timeouts.
export const maxDuration = 30;

export const POST = createContactHandler({
  env: process.env,
  rateLimit: checkContactRateLimit,
  sendMail: async (mail) => {
    // The handler has already validated the configuration; re-read so credentials
    // never pass through the handler. Construct lazily: missing settings must not break builds.
    const smtp = readSmtpConfig(process.env);
    if (!smtp.ok) throw new Error("Email delivery failed");
    const transport = nodemailer.createTransport(smtpTransportOptions(smtp.config));
    try {
      await transport.sendMail({
        from: mail.from,
        to: mail.to,
        // Address object: the customer's address is never parsed as a list or display name.
        replyTo: { name: "", address: mail.replyTo },
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      });
    } catch {
      // SMTP replies may echo addresses or server details: never forward or log them.
      throw new Error("Email delivery failed");
    } finally {
      transport.close();
    }
  },
});
