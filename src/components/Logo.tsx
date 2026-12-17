type Props = { className?: string; tone?: "dark" | "light"; withText?: boolean };

export function Monogram({ className, tone = "dark", accent = true }: { className?: string; tone?: "dark" | "light"; accent?: boolean }) {
  const ink = tone === "dark" ? "#121212" : "#ffffff";
  return (
    <svg viewBox="0 0 57 48" className={className} aria-hidden="true">
      <path d="M3 44 L15.5 4 L28 44 L28 4 L41 30 L54 4 L54 44" fill="none" stroke={ink} strokeWidth="5" strokeLinejoin="miter" strokeMiterlimit="4" />
      <path d="M6.5 31 H24.5" stroke={accent ? (tone === "dark" ? "#7FA61E" : "#9BC43A") : ink} strokeWidth="5" />
    </svg>
  );
}

export default function Logo({ className = "", tone = "dark", withText = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Monogram className="h-7 w-auto" tone={tone} />
      {withText && (
        <span className="leading-none">
          <span className={`block font-display text-[15px] font-bold tracking-[0.06em] ${tone === "dark" ? "text-ink" : "text-white"}`}>ARTHUR MULLER</span>
          <span className={`mt-1 block text-[8.5px] font-medium tracking-[0.34em] ${tone === "dark" ? "text-muted" : "text-white/60"}`}>PERSONAL TRAINER</span>
        </span>
      )}
    </span>
  );
}
