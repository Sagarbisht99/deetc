"use client";

import { useState } from "react";
import { ArrowUpRight } from "./Icons";

const fieldClass =
  "w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-[14px] text-white placeholder:text-white/30 transition-colors focus:border-accent/60 focus:outline-none focus:ring-1 focus:ring-accent/30";

const labelClass =
  "mb-2 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40";

type Status = "idle" | "sending" | "sent" | "error";

type EnquiryFormProps = {
  idPrefix?: string;
  submitLabel?: string;
  note?: string;
  phone?: string;
  onSubmitted?: () => void;
};

export default function EnquiryForm({
  idPrefix = "enquiry",
  submitLabel = "Send enquiry",
  note = "We usually respond within one business day.",
  phone,
  onSubmitted,
}: EnquiryFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  if (status === "sent") {
    return (
      <div className="animate-fade-up">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-accent/15">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5 text-accent">
            <path
              d="m4.5 10.5 3.5 3.5 7.5-8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <h3 className="mt-6 font-heading text-[24px] font-normal leading-[1.25] text-white">
          Thanks — your enquiry is on its way.
        </h3>
        <p className="mt-3 max-w-[420px] text-[14px] leading-[1.75] text-white/60">
          Our team will get back to you within one business day.
          {phone ? (
            <>
              {" "}
              For urgent requirements, call us on {phone}.
            </>
          ) : null}
        </p>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            onSubmitted?.();
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-white/40 hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setStatus("sending");
        setError("");

        const form = event.currentTarget;
        const data = Object.fromEntries(new FormData(form));

        try {
          const response = await fetch("/api/enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          const result = await response.json();
          if (!response.ok) {
            throw new Error(result.error || "Something went wrong.");
          }
          form.reset();
          setStatus("sent");
        } catch (err) {
          setStatus("error");
          setError(err instanceof Error ? err.message : "Please try again.");
        }
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${idPrefix}-name`}>
            Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor={`${idPrefix}-phone`}>
            Phone number *
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`${idPrefix}-email`}>
            Email *
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@organisation.com"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`${idPrefix}-message`}>
            Message *
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            required
            rows={5}
            placeholder="Tell us about your requirement, site and timeline."
            className={`${fieldClass} resize-y`}
          />
        </div>
      </div>

      {error ? (
        <p className="mt-5 rounded-lg border border-red-500/25 bg-red-500/10 px-4 py-3 text-[12.5px] text-red-200">
          {error}
        </p>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-[12.5px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : submitLabel}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
        <p className="text-[11.5px] leading-[1.5] text-white/35">{note}</p>
      </div>
    </form>
  );
}
