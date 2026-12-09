import type { CSSProperties } from "react";

// Hardcoded on purpose — this strip is static, no data source.
const ITEMS = [
  "Scientific Research & Lab Solutions",
  "Energy & Environmental Technologies",
  "Forensic & Crime Laboratory Systems",
  "Smart Infrastructure",
  "Research Institutes",
  "Urban Transport",
  "Government Agencies",
  "Our Clients",
  "Blog",
  "Contact",
  "Get a Quote",
];

export default function BottomMarquee() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <aside
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-40 overflow-hidden border-t border-accent/25 bg-[#0b0c0d]/95 backdrop-blur-md"
    >
      <div
        className="marquee"
        style={{ "--marquee-duration": "56s" } as CSSProperties}
      >
        <ul className="marquee-track items-center py-3.5">
          {track.map((item, index) => (
            <li key={`${item}-${index}`} className="flex shrink-0 items-center">
              <span className="whitespace-nowrap px-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-4 w-px bg-accent/40"
              />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
