import { useEffect, useRef } from 'react';
import { Copy } from 'lucide-react';
import { type BriefSectionMeta } from '../lib/analyzer';

interface BriefSectionCardProps {
  meta: BriefSectionMeta;
  value: string;
  onChange: (value: string) => void;
  onCopy: (text: string) => void;
}

export function BriefSectionCard({
  meta,
  value,
  onChange,
  onCopy,
}: BriefSectionCardProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(84, el.scrollHeight + 4)}px`;
  }, [value]);

  return (
    <article className="py-6 first:pt-2 last:pb-2">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono-num text-xs font-medium text-[var(--muted)]">
              {meta.index}
            </span>
            <h3 className="font-display text-lg font-medium tracking-tight text-[var(--ink)]">
              {meta.title}
            </h3>
          </div>
          <p className="mt-0.5 pl-6 text-xs sm:text-sm text-[var(--muted)]">
            {meta.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onCopy(value)}
          aria-label={`Copy ${meta.title}`}
          title="Copy this section"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-transparent text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={meta.title}
        rows={3}
        className="mt-3 w-full resize-y rounded-md border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-[14.5px] leading-relaxed text-[var(--ink)] transition-colors focus:border-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]/20"
      />
    </article>
  );
}
