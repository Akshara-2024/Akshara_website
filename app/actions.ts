"use server";
import { sendMail } from "@/lib/email";
import { enquirySchema, newsletterSchema, normalisePhone, type FormState } from "@/lib/schemas";
import { site } from "@/content/site";

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
    website: formData.get("website") ?? "",
  });
  if (!parsed.success) {
    // A filled honeypot means a bot: pretend it worked.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return { status: "success" };
    return { status: "error", fieldErrors: { email: parsed.error.issues[0]?.message ?? "Please check your email." } };
  }
  const res = await sendMail({
    subject: `New newsletter sign-up: ${parsed.data.email}`,
    text: `${parsed.data.email} would like updates from ${site.name}.`,
    replyTo: parsed.data.email,
  });
  if (!res.ok) {
    return { status: "error", message: `Sorry, something went wrong. Please try again or WhatsApp us on ${site.contact.phones[0].label}.` };
  }
  return { status: "success" };
}

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = Object.fromEntries(["parentName", "phone", "email", "childAge", "program", "message", "website"].map((k) => [k, String(formData.get(k) ?? "")]));
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return { status: "success" }; // bot
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) {
      const k = String(i.path[0]);
      if (!fieldErrors[k]) fieldErrors[k] = i.message;
    }
    return { status: "error", fieldErrors, message: "Please check the highlighted fields." };
  }
  const d = parsed.data;
  const res = await sendMail({
    subject: `New enquiry: ${d.parentName} (${d.program})`,
    replyTo: d.email || undefined,
    text: [
      `Parent name: ${d.parentName}`,
      `Phone: +91 ${normalisePhone(d.phone)}`,
      `Email: ${d.email || "-"}`,
      `Child's age: ${d.childAge}`,
      `Program: ${d.program}`,
      "",
      d.message || "(no message)",
    ].join("\n"),
  });
  if (!res.ok) {
    return { status: "error", message: `Sorry, we couldn't send your enquiry. Please call or WhatsApp us on ${site.contact.phones[0].label}.` };
  }
  return { status: "success" };
}
