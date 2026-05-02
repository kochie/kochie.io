export function Ridgeline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 130"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M0 130 L0 100 L60 100 L60 88 L120 88 L120 96 L180 96 L180 70 L240 70 L240 80 L260 80 L260 60 L300 60 L300 88 L360 88 L360 74 L420 74 L420 40 L460 40 L460 60 L500 60 L500 28 L520 28 L520 60 L560 60 L560 46 L620 46 L620 70 L680 70 L680 32 L720 32 L720 60 L760 60 L760 80 L820 80 L820 66 L880 66 L880 90 L940 90 L940 74 L1000 74 L1000 96 L1060 96 L1060 80 L1120 80 L1120 100 L1200 100 L1200 130 Z"
      />
    </svg>
  );
}
