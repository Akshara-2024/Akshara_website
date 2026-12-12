"use client";
import { AnimatePresence, m } from "framer-motion";
import { useActionState, useState } from "react";
import { subscribe } from "@/app/actions";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import type { FormState } from "@/lib/schemas";
import { cn } from "@/lib/utils";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export function NewsletterForm({ successText }: { successText: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(subscribe, { status: "idle" });
  const [touched, setTouched] = useState(false);
  const [value, setValue] = useState("");
  const clientError = touched && value && !emailOk(value) ? "That email doesn't look quite right. Please check it." : "";
  const error = clientError || state.fieldErrors?.email;

  return (
    <div className="relative min-h-[132px]" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {state.status === "success" ? (
          <m.div key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 rounded-card bg-white p-5 shadow-soft">
            <SuccessCheck className="size-12 shrink-0" />
            <p className="font-display text-lg font-bold text-ink">{successText}</p>
          </m.div>
        ) : (
          <m.form key="form" action={action} noValidate exit={{ opacity: 0, y: -8 }} onSubmit={() => setTouched(true)} className="w-full">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={() => setTouched(true)}
                aria-invalid={!!error}
                aria-describedby={error ? "newsletter-error" : undefined}
                className={cn(
                  "min-h-14 w-full flex-1 rounded-full border-2 bg-white px-6 text-base text-ink shadow-soft placeholder:text-ink-muted/70 focus:outline-none focus:ring-4 focus:ring-star/60",
                  error ? "border-berry" : "border-transparent focus:border-royal",
                )}
              />
              {/* honeypot */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="newsletter-website">Leave this empty</label>
                <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <m.button
                type="submit"
                disabled={pending}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-star px-8 font-display text-lg font-bold text-ink shadow-star disabled:opacity-70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white sm:w-auto"
              >
                {pending ? (
                  <>
                    <span aria-hidden className="size-5 animate-spin rounded-full border-[3px] border-ink/30 border-t-ink" />
                    Joining…
                  </>
                ) : (
                  "Keep me posted"
                )}
              </m.button>
            </div>
            {error && (
              <p id="newsletter-error" className="mt-3 pl-4 text-sm font-bold text-berry-100">
                <span aria-hidden>⚠️ </span>
                {error}
              </p>
            )}
            {state.message && <p className="mt-3 pl-4 text-sm font-bold text-berry-100">{state.message}</p>}
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
