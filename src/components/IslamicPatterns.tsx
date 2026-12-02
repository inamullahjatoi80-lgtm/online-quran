interface PatternProps {
  className?: string;
}

/**
 * Delicate 8-pointed Rub el Hizb inspired geometric star divider
 * rendered in muted gold hairlines.
 */
export function GeometricDivider({ className = '' }: PatternProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-[#B88B36]/25" />
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 text-[#B88B36]"
      >
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          transform="rotate(45 12 12)"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1" strokeOpacity="0.85" />
      </svg>
      <div className="h-px flex-1 bg-[#B88B36]/25" />
    </div>
  );
}

/**
 * Subtle Islamic geometric star emblem for section accents.
 */
export function GeometricStarMark({ className = 'w-5 h-5' }: PatternProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="6.5"
        y="6.5"
        width="15"
        height="15"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="6.5"
        y="6.5"
        width="15"
        height="15"
        transform="rotate(45 14 14)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="14" cy="14" r="2.5" fill="currentColor" />
    </svg>
  );
}
