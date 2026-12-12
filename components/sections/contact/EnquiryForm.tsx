"use client";
import { AnimatePresence, m } from "framer-motion";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitEnquiry } from "@/app/actions";
import { Confetti } from "@/components/ui/Confetti";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { enquiryForm } from "@/content/contact";
import { enquirySchema, type FormState } from "@/lib/schemas";
import { cn } from "@/lib/utils";

type Field = "parentName" | "phone" | "email" | "childAge" | "program" | "message";
const empty: Record<Field, string> = { parentName: "", phone: "", email: "", childAge: "", program: "", message: "" };

const inputCls = (err?: string) =>
  cn(
    "min-h-12 w-full rounded-2xl border-2 bg-cream px-4 py-3 text-base text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-white focus:outline-none focus:ring-4 focus:ring-star/50",
    err ? "border-berry" : "border-transparent focus:border-royal",
  );

function validateField(name: Field, values: Record<Field, string>) {
  const r = enquirySchema.shape[name].safeParse(values[name]);
  return r.success ? "" : r.error.issues[0]?.message ?? "";
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitEnquiry, { status: "idle" });
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const formRef = useRef<HTMLFormElement>(null);

  // Prefill from ?program=… or ?enquiry=visit (links from program cards and "Book a visit" buttons)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const program = q.get("program");
    const visit = q.get("enquiry") === "visit";
    setValues((v) => ({
      ...v,
      program: program && enquiryForm.programs.includes(program) ? program : visit ? "School visit only" : v.program,
      message: visit ? enquiryForm.visitMessage : v.message,
    }));
  }, []);

  // Show server-side errors and move focus to the first invalid field.
  useEffect(() => {
    if (state.status === "error" && state.fieldErrors) {
      setErrors(state.fieldErrors as Partial<Record<Field, string>>);
      const first = Object.keys(state.fieldErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }, [state]);

  const set = (name: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (errors[name]) setErrors((er) => ({ ...er, [name]: validateField(name, next) }));
  };
  const blur = (name: Field) => () => setErrors((er) => ({ ...er, [name]: validateField(name, values) }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const all: Partial<Record<Field, string>> = {};
    (Object.keys(empty) as Field[]).forEach((k) => {
      const msg = validateField(k, values);
      if (msg) all[k] = msg;
    });
    if (Object.keys(all).length) {
      e.preventDefault();
      setErrors(all);
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(all)[0]}"]`)?.focus();
    }
  };

  const err = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-sm font-bold text-berry-700">
        {errors[name]}
      </p>
    ) : null;
  const a11y = (name: Field) => ({ "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined });

  if (state.status === "success") {
    return (
      <m.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative flex flex-col items-center py-10 text-center" role="status">
        <Confetti />
        <SuccessCheck className="size-20" />
        <h3 className="mt-5 font-display text-display-md font-bold text-ink">{enquiryForm.success.title}</h3>
        <p className="mt-2 max-w-sm text-ink-soft">{enquiryForm.success.text}</p>
      </m.div>
    );
  }

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="parentName" className="mb-1.5 block font-bold text-ink">
            Parent&apos;s name <span className="text-berry-700">*</span>
          </label>
          <input id="parentName" name="parentName" type="text" autoComplete="name" required value={values.parentName} onChange={set("parentName")} onBlur={blur("parentName")} className={inputCls(errors.parentName)} {...a11y("parentName")} />
          {err("parentName")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block font-bold text-ink">
            Mobile number <span className="text-berry-700">*</span>
          </label>
          <input id="phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98xxx xxxxx" required value={values.phone} onChange={set("phone")} onBlur={blur("phone")} className={inputCls(errors.phone)} {...a11y("phone")} />
          {err("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block font-bold text-ink">
          Email <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set("email")} onBlur={blur("email")} className={inputCls(errors.email)} {...a11y("email")} />
        {err("email")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="childAge" className="mb-1.5 block font-bold text-ink">
            Child&apos;s age <span className="text-berry-700">*</span>
          </label>
          <select id="childAge" name="childAge" required value={values.childAge} onChange={set("childAge")} onBlur={blur("childAge")} className={cn(inputCls(errors.childAge), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230B0A4A%22 stroke-width=%222.5%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-12")} {...a11y("childAge")}>
            <option value="">Choose…</option>
            {enquiryForm.childAges.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          {err("childAge")}
        </div>
        <div>
          <label htmlFor="program" className="mb-1.5 block font-bold text-ink">
            Interested in <span className="text-berry-700">*</span>
          </label>
          <select id="program" name="program" required value={values.program} onChange={set("program")} onBlur={blur("program")} className={cn(inputCls(errors.program), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230B0A4A%22 stroke-width=%222.5%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-12")} {...a11y("program")}>
            <option value="">Choose…</option>
            {enquiryForm.programs.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          {err("program")}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block font-bold text-ink">
          Message <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={4} value={values.message} onChange={set("message")} onBlur={blur("message")} className={cn(inputCls(errors.message), "min-h-28 resize-y")} {...a11y("message")} />
        {err("message")}
      </div>

      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <AnimatePresence>
        {state.status === "error" && state.message && (
          <m.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="rounded-2xl bg-berry-50 px-4 py-3 font-bold text-berry-700">
            {state.message}
          </m.p>
        )}
      </AnimatePresence>

      <m.button
        type="submit"
        disabled={pending}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-star px-8 font-display text-lg font-bold text-ink shadow-star disabled:opacity-70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal"
      >
        {pending ? (
          <>
            <span aria-hidden className="size-5 animate-spin rounded-full border-[3px] border-ink/30 border-t-ink" />
            Sending…
          </>
        ) : (
          "Send enquiry"
        )}
      </m.button>
    </form>
  );
}
