"use client";

import { useId, useRef, useState } from "react";
import { extraProductOptions, productLabel, productOptionGroups, rfq } from "@/data/contact";
import { site } from "@/data/site";
import { track } from "@/lib/analytics";
import { compressImage } from "@/lib/compress-image";
import { EMAIL_MAX_LENGTH, isValidEmail } from "@/lib/email-validation";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/Button";

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "block w-full rounded-xl border border-line bg-white px-4 py-3 text-[0.95rem] text-charcoal placeholder:text-grey/60 transition-colors focus:border-leaf focus:ring-2 focus:ring-leaf/25 focus:outline-none";
const labelCls = "mb-1.5 block text-sm font-medium text-charcoal";

/**
 * Request a Quote form (brief §8.2).
 * `initialProduct` comes from ?product=… (Get a Quote buttons, consultation CTAs).
 */
export function RfqForm({ initialProduct = "" }: { initialProduct?: string }) {
  const id = useId();
  const f = (name: string) => `${id}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);
  const [product, setProduct] = useState(productLabel(initialProduct) ? initialProduct : "");
  const [urgent, setUrgent] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  /** Same check as the server. Returns true when the address is valid. */
  const checkEmail = (value: string) => {
    const ok = isValidEmail(value.trim());
    setEmailError(ok ? "" : rfq.emailInvalid);
    return ok;
  };
  const [error, setError] = useState("");

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0] ?? null;
    setFileError("");
    if (!picked) return setFile(null);
    const okType = /^(image\/(jpeg|png)|application\/pdf)$/.test(picked.type);
    if (!okType) {
      e.target.value = "";
      setFile(null);
      return setFileError("Please choose a JPG, PNG or PDF file.");
    }
    if (picked.size > rfq.upload.maxInputBytes || (picked.type === "application/pdf" && picked.size > rfq.upload.maxSendBytes)) {
      e.target.value = "";
      setFile(null);
      return setFileError(rfq.upload.hint);
    }
    setFile(picked);
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
    if (emailInput && !checkEmail(emailInput.value)) {
      emailInput.focus();
      return;
    }

    setStatus("sending");
    setError("");

    const fd = new FormData(form);
    fd.set("urgent", urgent ? "yes" : "no");
    fd.delete("file");
    if (file) {
      const toSend = await compressImage(file, rfq.upload.maxSendBytes);
      if (toSend.size > rfq.upload.maxSendBytes) {
        setStatus("error");
        setError(rfq.upload.hint);
        return;
      }
      fd.set("file", toSend, toSend.name);
    }

    try {
      const res = await fetch("/api/rfq", { method: "POST", body: fd });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        // The server's messages are written for visitors (validation, rate limit, or the
        // phone/WhatsApp fallback when sending fails); fall back to the generic one.
        setStatus("error");
        setError(json.error || rfq.error);
        return;
      }
      track("generate_lead", {
        form: "rfq",
        product: String(fd.get("product") ?? ""),
        industry: String(fd.get("industry") ?? ""),
        urgent,
      });
      setStatus("sent");
      formRef.current?.reset();
      setFile(null);
      setUrgent(false);
      setProduct("");
    } catch {
      setStatus("error");
      setError(rfq.error);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 rounded-2xl border border-leaf/40 bg-offwhite p-6 sm:p-8">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-leaf text-white">
          <Icon name="check" className="size-6" strokeWidth={2.5} />
        </span>
        <p className="text-lg leading-relaxed text-charcoal">{rfq.success}</p>
        <button type="button" className={buttonClass("outline", "sm")} onClick={() => setStatus("idle")}>
          Send another requirement
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-describedby={`${id}-req`}>
      <p id={`${id}-req`} className="text-sm text-grey sm:col-span-2">
        Fields marked <span className="text-[#C2593F]">*</span> are required.
      </p>

      {/* Honeypot (hidden from people and screen readers) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={f("website")}>Website</label>
        <input id={f("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field label="Name" htmlFor={f("name")} required>
        <input id={f("name")} name="name" type="text" required autoComplete="name" maxLength={100} className={input} />
      </Field>
      <Field label="Company name" htmlFor={f("company")} required>
        <input id={f("company")} name="company" type="text" required autoComplete="organization" maxLength={150} className={input} />
      </Field>
      <Field label="Phone / WhatsApp" htmlFor={f("phone")} required>
        <input
          id={f("phone")}
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern="[0-9+()\-\s]{10,}"
          title="At least 10 digits"
          maxLength={30}
          className={input}
        />
      </Field>
      <Field label="Email" htmlFor={f("email")} required>
        <input
          id={f("email")}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          maxLength={EMAIL_MAX_LENGTH}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? `${f("email-hint")} ${f("email-error")}` : f("email-hint")}
          onBlur={(e) => e.target.value.trim() && checkEmail(e.target.value)}
          onChange={() => emailError && setEmailError("")}
          className={`${input} ${emailError ? "border-[#C2593F]" : ""}`}
        />
        <p id={f("email-hint")} className="mt-1.5 text-xs text-grey">
          {rfq.emailHint}
        </p>
        {emailError && (
          <p id={f("email-error")} role="alert" className="mt-1 text-sm text-[#C2593F]">
            {emailError}
          </p>
        )}
      </Field>
      <Field label="City / Industrial area" htmlFor={f("city")}>
        <input id={f("city")} name="city" type="text" autoComplete="address-level2" maxLength={120} className={input} />
      </Field>
      <Field label="Industry" htmlFor={f("industry")} required>
        <select id={f("industry")} name="industry" required defaultValue="" className={`${input} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`} style={chevron}>
          <option value="" disabled>
            Select your industry
          </option>
          {rfq.industries.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Product" htmlFor={f("product")} required className="sm:col-span-2">
        <select
          id={f("product")}
          name="product"
          required
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className={`${input} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
          style={chevron}
        >
          <option value="" disabled>
            Select a product
          </option>
          {extraProductOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
          {productOptionGroups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>

      <Field label="Equipment size / details" htmlFor={f("equipment")} className="sm:col-span-2">
        <textarea id={f("equipment")} name="equipment" rows={3} maxLength={2000} placeholder={rfq.placeholders.equipment} className={input} />
      </Field>
      <Field label="Process details" htmlFor={f("process")} className="sm:col-span-2">
        <textarea id={f("process")} name="process" rows={3} maxLength={2000} placeholder={rfq.placeholders.process} className={input} />
      </Field>

      <Field label="Quantity" htmlFor={f("quantity")}>
        <input id={f("quantity")} name="quantity" type="text" maxLength={120} className={input} />
      </Field>

      <div>
        <span id={f("urgent-label")} className={labelCls}>
          Urgent requirement?
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={urgent}
          aria-labelledby={f("urgent-label")}
          onClick={() => setUrgent((u) => !u)}
          className="inline-flex h-[3.125rem] items-center gap-3 rounded-xl border border-line bg-white px-4 text-[0.95rem]"
        >
          <span className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${urgent ? "bg-leaf" : "bg-line"}`}>
            <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform ${urgent ? "translate-x-5" : ""}`} />
          </span>
          <span className={urgent ? "font-semibold text-brand" : "text-grey"}>{urgent ? "Yes" : "No"}</span>
        </button>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={f("file")} className={labelCls}>
          Upload photo or drawing
        </label>
        <label
          htmlFor={f("file")}
          className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-brand/30 bg-offwhite px-4 py-4 transition-colors hover:border-leaf focus-within:border-leaf"
        >
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-brand">
            <Icon name="image" className="size-5" />
          </span>
          <span className="min-w-0 flex-1 text-sm">
            <span className="block truncate font-medium text-charcoal">{file ? file.name : "Choose a file"}</span>
            <span className="block text-grey">{rfq.upload.hint}</span>
          </span>
        </label>
        <input id={f("file")} name="file" type="file" accept={rfq.upload.accept} onChange={onFile} className="sr-only" />
        {fileError && (
          <p role="alert" className="mt-2 text-sm text-[#C2593F]">
            {fileError}
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-[#C2593F]/30 bg-[#C2593F]/5 px-4 py-3 text-sm text-[#9A3E28] sm:col-span-2">
          {error || rfq.error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
          {status === "sending" ? "Sending…" : rfq.submit}
        </button>
        <a href={`mailto:${site.email}`} className="text-sm text-grey hover:text-brand">
          {site.email}
        </a>
      </div>
    </form>
  );
}

const chevron: React.CSSProperties = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230B4F2C' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
};

function Field({
  label,
  htmlFor,
  required,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={labelCls}>
        {label}
        {required && (
          <span className="ml-0.5 text-[#C2593F]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}
