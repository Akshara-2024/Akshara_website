import "server-only";
import { Resend } from "resend";

/**
 * Sends an email through Resend. Needs RESEND_API_KEY and CONTACT_TO_EMAIL.
 * In development without a key it logs the email instead, so forms can be tested locally.
 */
export async function sendMail({ subject, text, replyTo }: { subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Akshara Academy <onboarding@resend.dev>";
  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[email:dev] ${subject}\n${text}`);
      return { ok: true as const };
    }
    console.error("RESEND_API_KEY / CONTACT_TO_EMAIL not set");
    return { ok: false as const };
  }
  const resend = new Resend(key);
  const { error } = await resend.emails.send({ from, to, subject, text, replyTo });
  if (error) {
    console.error("Resend error", error);
    return { ok: false as const };
  }
  return { ok: true as const };
}
