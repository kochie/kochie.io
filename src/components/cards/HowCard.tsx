type Shape = 1 | 2 | 3;
type Props = {
  shape: Shape;
  label: string;
  title: string;
  body: string;
};

const TOP = {
  1: "border-t-(--color-signal)",
  2: "border-t-(--color-patina)",
  3: "border-t-(--color-text)",
} as const;

const LABEL = {
  1: "text-(--color-signal-deep)",
  2: "text-(--color-patina)",
  3: "text-(--color-text)",
} as const;

export function HowCard({ shape, label, title, body }: Props) {
  return (
    <div className={`p-6 border border-(--color-rule) border-t-[4px] ${TOP[shape]} rounded-sm bg-(--color-bg-soft)`}>
      <div className={`text-xs font-bold tracking-wider mb-2 ${LABEL[shape]}`}>{label}</div>
      <h4 className="text-lg font-semibold text-(--color-text) mb-2">{title}</h4>
      <p className="text-sm text-(--color-text-mute) leading-relaxed">{body}</p>
    </div>
  );
}
