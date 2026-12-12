import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().min(1, "Please enter your email address.").email("That email doesn't look quite right. Please check it."),
  // Honeypot: real people never see or fill this field.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type FormState = { status: "idle" | "success" | "error"; message?: string; fieldErrors?: Record<string, string> };

/** Indian mobile numbers: 10 digits starting 6–9, optional +91 / 0 prefix, spaces or dashes allowed. */
export const normalisePhone = (v: string) => v.replace(/[^\d]/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
export const phoneOk = (v: string) => /^[6-9]\d{9}$/.test(normalisePhone(v));

export const enquirySchema = z.object({
  parentName: z.string().trim().min(2, "Please tell us your name.").max(80, "That name is a little long."),
  phone: z.string().trim().refine(phoneOk, "Please enter a 10-digit mobile number."),
  email: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), "That email doesn't look quite right."),
  childAge: z.string().min(1, "Please choose your child's age."),
  program: z.string().min(1, "Please choose a program."),
  message: z.string().trim().max(1000, "Please keep your message under 1000 characters."),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
