type IconProps = { className?: string };

export function ScientificIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.5 3h5M10.5 3v5.6L5.9 17a2.4 2.4 0 0 0 2.1 3.5h8a2.4 2.4 0 0 0 2.1-3.5L13.5 8.6V3" />
      <path d="M8 14.5h8" />
      <circle cx="10.5" cy="17.5" r=".7" fill="currentColor" stroke="none" />
      <circle cx="13.6" cy="16.2" r=".7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function EnergyIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M13 2.5 5.5 13.2H11l-1 8.3 7.5-10.7H12l1-8.3Z" />
    </svg>
  );
}

export function ForensicIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3.2a8.8 8.8 0 0 0-8.8 8.8v2.2" />
      <path d="M12 3.2A8.8 8.8 0 0 1 20.8 12v3.4" />
      <path d="M8.2 11.6a3.8 3.8 0 0 1 7.6 0v5.2" />
      <path d="M12 8.4v8.9" />
      <path d="M5.4 18.6A9.6 9.6 0 0 1 3.6 14" />
      <path d="M18.8 19.6a13 13 0 0 0 .4-3.2" />
    </svg>
  );
}

export function SmartInfraIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="4.8" r="2.1" />
      <circle cx="4.9" cy="18.4" r="2.1" />
      <circle cx="19.1" cy="18.4" r="2.1" />
      <path d="M10.6 6.7 6.3 16.5M13.4 6.7l4.3 9.8M7 18.4h10" />
    </svg>
  );
}

export function ChipIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
      <rect x="10" y="10" width="4" height="4" rx=".6" />
      <path d="M9 6.5V3.5M12 6.5V3.5M15 6.5V3.5M9 20.5v-3M12 20.5v-3M15 20.5v-3M6.5 9h-3M6.5 12h-3M6.5 15h-3M20.5 9h-3M20.5 12h-3M20.5 15h-3" />
    </svg>
  );
}

export function MaterialsIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m12 2.8 7.6 4.4v8.8L12 20.4l-7.6-4.4V7.2L12 2.8Z" />
      <path d="m4.8 7.5 7.2 4.2 7.2-4.2M12 11.7v8.4" />
      <circle cx="12" cy="11.7" r="1.5" />
    </svg>
  );
}

export function AutomationIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3.5" y="12" width="8" height="7.5" rx="1.4" />
      <path d="M7.5 12V8.5h8.2" />
      <circle cx="17.5" cy="8.5" r="2.3" />
      <path d="M17.5 4.2V2.5M21.4 8.5h1.7M17.5 12.8v1.4M13.6 8.5h-1.4" />
      <path d="M5.7 15.5h.01M8.8 15.5h.01M5.7 17.8h4.4" />
    </svg>
  );
}

const ICONS = {
  scientific: ScientificIcon,
  energy: EnergyIcon,
  forensic: ForensicIcon,
  smart: SmartInfraIcon,
  chip: ChipIcon,
  materials: MaterialsIcon,
  automation: AutomationIcon,
} as const;

export type CategoryIconKey = keyof typeof ICONS;

export default function CategoryIcon({
  name,
  className = "",
}: {
  name: CategoryIconKey;
  className?: string;
}) {
  const Icon = ICONS[name];
  return <Icon className={className} />;
}
