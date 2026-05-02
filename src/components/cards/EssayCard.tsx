type Props = {
  title: string;
  url: string;
  meta: string;
  blurb: string;
};

export function EssayCard({ title, url, meta, blurb }: Props) {
  return (
    <a
      href={url}
      className="block p-5 border border-(--color-rule) border-l-[3px] border-l-(--color-patina) rounded-sm bg-(--color-bg) hover:border-(--color-text) transition-colors"
    >
      <div className="text-xs text-(--color-patina) font-semibold tracking-wider uppercase mb-2">{meta}</div>
      <h4 className="text-[17px] font-semibold mb-1.5 text-(--color-text)">{title}</h4>
      <p className="text-[13px] text-(--color-text-mute) leading-snug">{blurb}</p>
    </a>
  );
}
