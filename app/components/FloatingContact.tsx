import { getSiteIdentity } from "../../lib/site-identity";

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6.6 3.5h3l1.5 4-2 1.4a13.2 13.2 0 0 0 6 6l1.4-2 4 1.5v3c0 1.1-.9 2-2 2A16.5 16.5 0 0 1 3.5 5.5c0-1.1.9-2 2-2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.03a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.39c0-4.53 3.69-8.21 8.23-8.21a8.17 8.17 0 0 1 5.81 2.4 8.16 8.16 0 0 1 2.41 5.81c0 4.53-3.69 8.24-8.22 8.24Z" />
      <path d="M16.5 13.6c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.14-1.13-.42-2.15-1.33a8.1 8.1 0 0 1-1.49-1.85c-.16-.27-.02-.41.12-.55.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.11-.61-1.44-.84-1.98-.22-.53-.44-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.3s.99 2.67 1.13 2.85c.14.18 1.95 2.98 4.73 4.18.66.29 1.17.46 1.57.59.66.21 1.26.18 1.74.11.53-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32Z" />
    </svg>
  );
}

const tooltipClass =
  "pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-md border border-white/10 bg-[#0b0c0d] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/80 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100";

export default async function FloatingContact() {
  const identity = await getSiteIdentity();
  const PHONE_DISPLAY = identity.phone;
  const PHONE_HREF = identity.phoneHref;
  const WHATSAPP_HREF = `https://wa.me/${identity.whatsapp}?text=${encodeURIComponent(
    "Hello DEETC, I'd like to know more about your solutions.",
  )}`;

  return (
    <div className="fixed bottom-16 right-4 z-40 flex flex-col gap-2.5 sm:bottom-16 sm:right-6">
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with DEETC on WhatsApp"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_16px_38px_rgba(37,211,102,0.4)] sm:h-13 sm:w-13"
      >
        <span className={tooltipClass}>Chat on WhatsApp</span>
        <WhatsAppIcon className="h-6 w-6" />
      </a>

      <a
        href={PHONE_HREF}
        aria-label={`Call DEETC on ${PHONE_DISPLAY}`}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-accent text-[#0b1205] shadow-[0_10px_30px_rgba(163,211,79,0.24)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-accent-soft hover:shadow-[0_16px_38px_rgba(163,211,79,0.36)] sm:h-13 sm:w-13"
      >
        <span className={tooltipClass}>{PHONE_DISPLAY}</span>
        <PhoneIcon className="h-5 w-5" />
      </a>
    </div>
  );
}
