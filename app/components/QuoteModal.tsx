"use client";

import { useEffect, useRef } from "react";
import EnquiryForm from "./EnquiryForm";

export default function QuoteModal({
  open,
  onClose,
  phone,
}: {
  open: boolean;
  onClose: () => void;
  phone?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    const timer = window.setTimeout(() => {
      panelRef.current
        ?.querySelector<HTMLInputElement>("input")
        ?.focus({ preventScroll: true });
    }, 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        className="animate-fade-up relative my-auto w-full max-w-lg rounded-2xl border border-white/12 bg-[#0f1112] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.7)] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 rounded-t-2xl bg-[radial-gradient(70%_100%_at_50%_0%,rgba(163,211,79,0.1)_0%,transparent_75%)]"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote form"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors hover:border-white/30 hover:text-white"
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
            <path
              d="M3.5 3.5l9 9m0-9-9 9"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="relative">
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-accent/85">
            <span className="h-px w-7 bg-accent/70" />
            Get a Quote
          </p>
          <h2
            id="quote-modal-title"
            className="mt-4 font-heading text-[26px] font-normal leading-[1.15] tracking-[-0.015em] text-white"
          >
            Tell us what you need
          </h2>
          <p className="mt-2 max-w-[380px] text-[13.5px] leading-[1.7] text-white/55">
            Share your requirement and our team will come back with a
            configuration and indicative pricing.
          </p>

          <div className="mt-6">
            <EnquiryForm
              idPrefix="quote"
              submitLabel="Request a quote"
              note="No obligation — we reply within one business day."
              phone={phone}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
