"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

interface Props {
  variant?: "contact" | "quote";
  /** Service titles — the server only accepts titles from the service list. */
  serviceOptions: string[];
  phoneDisplay: string;
  /** Pre-selects a service (used on service pages). Must be one of serviceOptions. */
  defaultService?: string;
}

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<"name" | "email" | "phone", string>>;
const empty = { name: "", phone: "", email: "", service: "", message: "", website: "" };

// Mirrors the server rules in src/lib/contact/handler.ts (the server stays authoritative).
function validateClient(data: typeof empty): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.name.trim()) errors.name = "Skriv dit navn.";
  const email = data.email.trim();
  if (!email) errors.email = "Skriv din emailadresse.";
  else if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) errors.email = "Emailadressen ser ikke gyldig ud, fx navn@eksempel.dk.";
  if (data.phone.trim() && !/^[+\d\s().-]+$/.test(data.phone.trim())) errors.phone = "Telefonnummeret må kun indeholde tal, mellemrum og + ( ) - .";
  return errors;
}

// Field boundary has 3.2:1 contrast (WCAG 1.4.11). Focus = indigo border + soft 4 px ring,
// errors = red border + red ring; never colour alone (an error text with icon is always shown).
const field =
  "block min-h-12 w-full rounded-xl border border-[var(--color-field-line)] bg-white px-4 py-3 text-base text-ink " +
  "shadow-[0_1px_2px_rgb(20_23_38/0.04)] placeholder:text-muted/75 transition-[border-color,box-shadow] duration-150 " +
  "hover:border-brand-400 focus:border-brand-600 focus:ring-4 focus:ring-brand-500/20 focus:outline-none " +
  "aria-[invalid=true]:border-red-700 aria-[invalid=true]:focus:ring-red-600/20";
const label = "mb-2 block text-sm font-semibold text-ink";
const required = <span aria-hidden="true" className="ml-0.5 text-brand-600">*</span>;

export function ContactForm({ variant = "contact", serviceOptions, phoneDisplay, defaultService }: Props) {
  const initial = { ...empty, service: defaultService && serviceOptions.includes(defaultService) ? defaultService : "" };
  const [data, setData] = useState(initial);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  /** Bumped on every finished attempt so focus moves to the message even when the status repeats. */
  const [attempt, setAttempt] = useState(0);
  const feedback = useRef<HTMLDivElement>(null);
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const isQuote = variant === "quote";

  useEffect(() => {
    if (status === "success" || status === "error") feedback.current?.focus();
  }, [status, attempt]);

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    if (name in fieldErrors) setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const errors = validateClient(data);
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setStatus("error");
      setError("Ret venligst de markerede felter.");
      setAttempt((n) => n + 1);
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: variant }),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || result?.success !== true) {
        throw new Error(typeof result?.error === "string" ? result.error : "Serverfejl. Prøv igen senere.");
      }
      setStatus("success");
      setData(initial);
    } catch (err) {
      setStatus("error");
      setAttempt((n) => n + 1);
      setError(err instanceof Error && !(err instanceof TypeError) ? err.message : `Forbindelsen blev afbrudt. Vi kunne ikke bekræfte afsendelsen. Prøv igen eller ring på ${phoneDisplay}.`);
    }
  }

  if (status === "success") {
    return (
      <div ref={feedback} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] border border-sky-line bg-sky-soft px-6 py-10 text-center outline-none sm:px-10 sm:py-12">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_8px_20px_-10px_rgb(46_47_146/0.7)]">
          <Check aria-hidden="true" size={26} strokeWidth={2.5} />
        </span>
        <h3 className="mt-6 text-2xl font-bold text-ink">{isQuote ? "Tak for din forespørgsel" : "Tak for din besked"}</h3>
        <p className="mx-auto mt-2 max-w-sm text-muted">Vi vender tilbage til dig hurtigst muligt. Har du travlt, er du velkommen til at ringe på {phoneDisplay}.</p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClasses("secondary", "sm", "mt-7")}>
          Send en ny besked
        </button>
      </div>
    );
  }

  const errorText = (name: keyof FieldErrors) =>
    fieldErrors[name] ? (
      <p id={id(`${name}-error`)} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-700">
        <AlertCircle aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
        {fieldErrors[name]}
      </p>
    ) : null;
  const invalidProps = (name: keyof FieldErrors) => ({
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": fieldErrors[name] ? id(`${name}-error`) : undefined,
  });

  return (
    <form onSubmit={submit} noValidate aria-busy={status === "submitting"} className="space-y-5">
      {status === "error" && error && (
        <div ref={feedback} tabIndex={-1} role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm font-medium text-red-800 outline-none focus-visible:ring-4 focus-visible:ring-red-600/20">
          <AlertCircle aria-hidden="true" size={18} className="mt-px shrink-0 text-red-700" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className={label}>
            Navn {required}
          </label>
          <input id={id("name")} name="name" type="text" autoComplete="name" required maxLength={200} value={data.name} onChange={update} {...invalidProps("name")} className={field} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={id("phone")} className={label}>
            Telefon
          </label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={50} value={data.phone} onChange={update} {...invalidProps("phone")} className={field} />
          {errorText("phone")}
        </div>
      </div>

      <div>
        <label htmlFor={id("email")} className={label}>
          Email {required}
        </label>
        <input id={id("email")} name="email" type="email" autoComplete="email" required maxLength={254} value={data.email} onChange={update} {...invalidProps("email")} className={field} />
        {errorText("email")}
      </div>

      <div>
        <label htmlFor={id("service")} className={label}>
          Hvilken service drejer det sig om?
        </label>
        <select id={id("service")} name="service" value={data.service} onChange={update} className={`${field} cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22 fill=%22none%22 stroke=%22%232e2f92%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-12`}>
          <option value="">Vælg service (valgfrit)</option>
          {serviceOptions.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={id("message")} className={label}>
          {isQuote ? "Beskriv opgaven" : "Besked"}
        </label>
        <textarea id={id("message")} name="message" rows={5} maxLength={5000} value={data.message} onChange={update} placeholder={isQuote ? "Hvad skal laves, og hvor?" : undefined} className={`${field} resize-y`} />
      </div>

      {/* Honeypot — hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Hjemmeside</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" value={data.website} onChange={update} />
      </div>

      <p className="border-t border-line pt-5 text-sm leading-relaxed text-muted">
        {required} Skal udfyldes. Vi bruger kun dine oplysninger til at besvare din henvendelse — se vores{" "}
        <Link href="/privatliv" className="font-medium text-brand underline underline-offset-2">
          privatlivspolitik
        </Link>
        .
      </p>

      <button type="submit" disabled={status === "submitting"} className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
        {status === "submitting" ? (
          <>
            <Loader2 aria-hidden="true" size={18} className="animate-spin" /> Sender …
          </>
        ) : (
          <>
            {isQuote ? "Send forespørgsel" : "Send besked"} <Send aria-hidden="true" size={17} />
          </>
        )}
      </button>
    </form>
  );
}
