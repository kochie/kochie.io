type Props = { width?: number; className?: string };

export function Filigree({ width = 240, className = "" }: Props) {
  return (
    <svg
      width={width}
      height={(width / 240) * 14}
      viewBox="0 0 240 14"
      className={className}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        <path d="M0 7 L70 7" />
        <path d="M170 7 L240 7" />
        <circle cx="84" cy="7" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="156" cy="7" r="1.4" fill="currentColor" stroke="none" />
        <path d="M92 7 Q100 1, 110 7 T128 7 T148 7" />
        <path d="M120 2 L120 12" />
      </g>
    </svg>
  );
}
