interface SectionHeaderProps {
  chapter: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export default function SectionHeader({ chapter, title, subtitle, id }: SectionHeaderProps) {
  return (
    <div id={id} className="flex flex-col gap-3 max-w-[72ch]">
      <div className="flex items-center gap-3">
        <span className="font-mono-meta text-xs font-medium tracking-wider text-[#0a46a8] bg-[#0a46a8]/10 px-2.5 py-1 rounded-md">
          {chapter}
        </span>
        <span className="h-px flex-1 max-w-12 bg-[#1f2430]/15" aria-hidden="true" />
      </div>
      <h2 className="case-heading">{title}</h2>
      {subtitle && <p className="case-prose">{subtitle}</p>}
    </div>
  );
}
