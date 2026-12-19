"use client";

import { useId, useRef, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please add your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "That email address doesn't look right.";
  if (f.message.trim().length < 10) e.message = "A sentence or two about the project, please.";
  return e;
}

/** Contact form. Sends through the EmailJS REST API using the public NEXT_PUBLIC_EMAILJS_* keys. */
export default function ContactForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [fields, setFields] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honey, setHoney] = useState("");

  const update = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...fields, [k]: e.target.value };
    setFields(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(fields));
  };

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (status === "sending") return;
    const errs = validate(fields);
    setErrors(errs);
    setTouched({ name: true, email: true, message: true });
    const firstInvalid = (Object.keys(errs) as (keyof Fields)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    // Bots fill the hidden field: act as if it worked, send nothing.
    if (honey) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      if (!serviceId || !templateId || !publicKey) throw new Error("Email service is not configured");

      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: fields.name.trim(),
            reply_to: fields.email.trim(),
            message: fields.message.trim(),
            to_name: site.name,
          },
        }),
      });
      if (!res.ok) throw new Error(`EmailJS responded ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      submit();
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[10px] border border-rule bg-paper-2 p-6">
        <p className="text-[17px] font-semibold text-ink">Thanks, your message is on its way.</p>
        <p className="mt-1 text-[15px] text-muted">I&apos;ll reply within {site.responseTime}.</p>
        <button
          type="button"
          onClick={() => {
            setFields({ name: "", email: "", message: "" });
            setTouched({});
            setErrors({});
            setStatus("idle");
          }}
          className="link mt-4 text-[15px] text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = (k: keyof Fields) => {
    const invalid = !!(touched[k] && errors[k]);
    return {
      id: `${uid}-${k}`,
      name: k,
      value: fields[k],
      onChange: update(k),
      onBlur: blur(k),
      disabled: status === "sending",
      "aria-invalid": invalid,
      "aria-describedby": invalid ? `${uid}-${k}-error` : undefined,
      className: cn(
        "mt-2 block w-full rounded-[8px] border bg-paper-2 px-3.5 py-2.5 text-[16px] text-ink placeholder:text-muted/70",
        "transition-colors focus:border-accent focus:bg-paper focus:outline-none disabled:opacity-60",
        invalid ? "border-danger" : "border-rule hover:border-rule-strong",
      ),
    };
  };

  const error = (k: keyof Fields) =>
    touched[k] && errors[k] ? (
      <p id={`${uid}-${k}-error`} className="mt-1.5 text-[14px] text-danger">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form ref={formRef} noValidate onSubmit={submit} onKeyDown={onKeyDown} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="text-[15px] font-medium text-ink">
            Name
          </label>
          <input {...field("name")} type="text" autoComplete="name" />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="text-[15px] font-medium text-ink">
            Email
          </label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="text-[15px] font-medium text-ink">
          What are you working on?
        </label>
        <textarea {...field("message")} rows={6} className={cn(field("message").className, "resize-y")} />
        {error("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="text-[15px] text-danger">
          That didn&apos;t send. Please email me directly at{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-2">
            {site.email}
          </a>
          .
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-[8px] bg-ink px-5 py-2.5 text-[15px] font-medium text-paper transition-colors hover:bg-accent disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <span className="hidden text-[14px] text-muted sm:inline">or press Ctrl/⌘ + Enter</span>
      </div>
    </form>
  );
}
