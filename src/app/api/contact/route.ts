import { Resend } from "resend";
import { createContactHandler } from "@/lib/contact/handler";
import { checkContactRateLimit } from "@/lib/contact/rate-limit";

export const runtime = "nodejs";

export const POST = createContactHandler({
  env: process.env,
  rateLimit: checkContactRateLimit,
  sendMail: async (mail) => {
    // Construct lazily: missing credentials must not break page rendering/builds.
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send(mail);
    if (error) throw new Error("Email delivery failed");
  },
});
