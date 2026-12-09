export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronLeft({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 3 5 8l5 5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 3l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3.5 6 8 10.5 12.5 6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QuoteIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 20V11.2C0 5.02 3.34 1.16 9.1 0l1.2 2.6C6.8 3.8 5.1 6 5.1 8.8H10V20H0ZM17 20V11.2C17 5.02 20.34 1.16 26.1 0l1.2 2.6C23.8 3.8 22.1 6 22.1 8.8H27V20H17Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4.98 3.5a1.99 1.99 0 1 1-3.98 0 1.99 1.99 0 0 1 3.98 0ZM1.2 7h3.6v9H1.2V7Zm5.6 0h3.45v1.23h.05c.48-.9 1.65-1.85 3.4-1.85 3.64 0 4.3 2.4 4.3 5.5V16h-3.6v-4.06c0-.97-.02-2.22-1.35-2.22-1.35 0-1.56 1.05-1.56 2.15V16H6.8V7Z" />
    </svg>
  );
}

export function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.6 2h2.6l-5.7 6.5L17.2 18h-5.2l-4.1-5.4L3.2 18H.6l6.1-7L.8 2h5.3l3.7 4.9L13.6 2Zm-.9 14.3h1.4L4.8 3.6H3.3l9.4 12.7Z" />
    </svg>
  );
}

export function YouTubeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.6 5.2a2.2 2.2 0 0 0-1.5-1.6C14.7 3.2 9 3.2 9 3.2s-5.7 0-7.1.4A2.2 2.2 0 0 0 .4 5.2 23 23 0 0 0 0 9a23 23 0 0 0 .4 3.8 2.2 2.2 0 0 0 1.5 1.6c1.4.4 7.1.4 7.1.4s5.7 0 7.1-.4a2.2 2.2 0 0 0 1.5-1.6A23 23 0 0 0 18 9a23 23 0 0 0-.4-3.8ZM7.2 11.7V6.3L11.9 9l-4.7 2.7Z" />
    </svg>
  );
}

const MINI_PATHS = {
  grid: "M2.5 2.5h4v4h-4zM9.5 2.5h4v4h-4zM2.5 9.5h4v4h-4zM9.5 9.5h4v4h-4z",
  user: "M8 8.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4ZM3 14c0-2.6 2.2-4.2 5-4.2s5 1.6 5 4.2",
  users: "M6 7.8a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6ZM1.8 13.5c0-2.2 1.8-3.6 4.2-3.6s4.2 1.4 4.2 3.6M11 6.2a2 2 0 0 1 0 4M11.6 10.4c1.8.3 2.8 1.5 2.8 3.1",
  news: "M2.5 3.5h11v9h-11zM4.5 6h4M4.5 8.5h7M4.5 11h5M13.5 6h1.5v6.5h-1.5",
  book: "M2.5 3.2c2-.6 3.7-.4 5.5.8 1.8-1.2 3.5-1.4 5.5-.8v9c-2-.6-3.7-.4-5.5.8-1.8-1.2-3.5-1.4-5.5-.8v-9ZM8 4v9",
  help: "M6.1 6a2 2 0 1 1 3.4 1.4c-.8.8-1.5 1.2-1.5 2.4M8 12.6h.01",
  tag: "M2.5 8.3V3h5.3l5.7 5.7L8 13.5 2.5 8.3ZM4.8 4.8h.01",
  box: "M8 2 14 5v6l-6 3-6-3V5l6-3ZM2 5l6 3 6-3M8 8v6",
  mail: "M2 4h12v8H2V4ZM2.5 4.5 8 8.7l5.5-4.2",
  phone: "M4.4 2.3h2l1 2.7-1.4 1a9 9 0 0 0 4 4l1-1.4 2.7 1v2c0 .7-.6 1.3-1.3 1.3A11 11 0 0 1 3.1 3.6c0-.7.6-1.3 1.3-1.3Z",
  pin: "M8 14s4.2-4 4.2-7a4.2 4.2 0 1 0-8.4 0C3.8 10 8 14 8 14ZM8 8.2a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z",
  clock: "M8 2.2a5.8 5.8 0 1 0 0 11.6A5.8 5.8 0 0 0 8 2.2ZM8 5v3.3l2.2 1.3",
  chat: "M2.5 3.5h11v7h-6l-3.5 2.5V10.5h-1.5v-7ZM5.5 7h5",
  shield: "M8 2 13 4v4.2c0 3-2 5.3-5 6.3-3-1-5-3.3-5-6.3V4L8 2ZM6 8l1.4 1.4L10.2 6.6",
  spark: "M8 2.5 9.3 6l3.5 1.3L9.3 8.6 8 12l-1.3-3.4L3.2 7.3 6.7 6 8 2.5ZM12.8 11l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z",
  edit: "M3 13l-.4 2.4L5 15l7.3-7.3-2-2L3 13ZM11 4.2l1.6-1.6a1.4 1.4 0 0 1 2 2L13 6.2",
  trash: "M3 4.5h10M6.5 4.5V3h3v1.5M4.6 4.5l.6 8.5h5.6l.6-8.5M6.8 7v4M9.2 7v4",
  eye: "M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8ZM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  plus: "M8 3v10M3 8h10",
  close: "M4 4l8 8M12 4l-8 8",
  upload: "M8 10.5V2.5M5 5.5 8 2.5l3 3M2.5 10v3.5h11V10",
} as const;

export type MiniIconName = keyof typeof MINI_PATHS;

export function MiniIcon({
  name,
  className = "",
}: {
  name: MiniIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={MINI_PATHS[name]} />
    </svg>
  );
}

