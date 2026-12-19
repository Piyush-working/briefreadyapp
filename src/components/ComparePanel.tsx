import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { analyzeRequest } from '../lib/analyzer';
import { VAGUE_VS_CLEAR_DEMO } from '../lib/samples';

interface ComparePanelProps {
  onLoadIntoAnalyzer: (text: string) => void;
}

export function ComparePanel({ onLoadIntoAnalyzer }: ComparePanelProps) {
  const [beforeText, setBeforeText] = useState(VAGUE_VS_CLEAR_DEMO.vagueText);
  const [afterText, setAfterText] = useState(VAGUE_VS_CLEAR_DEMO.clearText);

  const before = useMemo(() => analyzeRequest(beforeText || ''), [beforeText]);
  const after = useMemo(() => analyzeRequest(afterText || ''), [afterText]);
  const delta = after.score - before.score;
  const fuzzyDelta = before.fuzzyTotal - after.fuzzyTotal;

  const resetDemo = () => {
    setBeforeText(VAGUE_VS_CLEAR_DEMO.vagueText);
    setAfterText(VAGUE_VS_CLEAR_DEMO.clearText);
  };

  return (
    <section id="compare" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[var(--ink)]">
            Compare vague vs. clear
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">
            Edit either side to see how adding a budget, a launch date, and exact
            features moves the clarity score and clears out fuzzy wording.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDemo}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset example
        </button>
      </div>

      {/* Delta Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-[var(--line)] rounded-lg border border-[var(--line)] bg-[var(--surface)] sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-[var(--muted)]">Before</p>
          <p
            className="font-mono-num mt-1 text-2xl font-semibold"
            style={{ color: before.level.color }}
          >
            {before.score}%
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">{before.level.shortLabel}</p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-[var(--muted)]">After</p>
          <p
            className="font-mono-num mt-1 text-2xl font-semibold"
            style={{ color: after.level.color }}
          >
            {after.score}%
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">{after.level.shortLabel}</p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-[var(--muted)]">Clarity change</p>
          <p
            className="font-mono-num mt-1 text-2xl font-semibold"
            style={{ color: delta >= 0 ? '#15803d' : '#b42318' }}
          >
            {delta > 0 ? `+${delta}` : delta}%
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            {delta > 0 ? 'Clearer request' : delta < 0 ? 'Less clear' : 'Unchanged'}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-[var(--muted)]">Fuzzy words cut</p>
          <p className="font-mono-num mt-1 text-2xl font-semibold text-[var(--ink)]">
            {fuzzyDelta >= 0 ? `-${fuzzyDelta}` : `+${Math.abs(fuzzyDelta)}`}
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            {before.fuzzyTotal} → {after.fuzzyTotal} highlighted
          </p>
        </div>
      </div>

      {/* Side-by-side editor cards */}
      <div className="grid gap-5 lg:grid-cols-2">
        {[
          {
            title: 'Version A — Initial request',
            text: beforeText,
            setText: setBeforeText,
            analysis: before,
          },
          {
            title: 'Version B — Clarified request',
            text: afterText,
            setText: setAfterText,
            analysis: after,
          },
        ].map((side) => (
          <div
            key={side.title}
            className="flex flex-col rounded-lg border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-base font-medium text-[var(--ink)]">
                {side.title}
              </h3>
              <span
                className="font-mono-num text-xs font-semibold whitespace-nowrap"
                style={{ color: side.analysis.level.color }}
              >
                {side.analysis.score}% · {side.analysis.level.shortLabel}
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)] ring-1 ring-inset ring-[var(--line)]">
              <div
                className="clarity-fill h-full w-full origin-left rounded-full"
                style={{
                  backgroundColor: side.analysis.level.color,
                  transform: `scaleX(${Math.max(0.03, side.analysis.score / 100)})`,
                  transition: 'transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                }}
              />
            </div>

            <textarea
              value={side.text}
              onChange={(e) => side.setText(e.target.value)}
              rows={5}
              aria-label={side.title}
              className="mt-4 w-full resize-y rounded-md border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]/20"
            />

            <p className="font-mono-num mt-3 text-xs text-[var(--muted)]">
              {side.analysis.fuzzyTotal > 0
                ? `${side.analysis.fuzzyTotal} fuzzy`
                : '0 fuzzy'}
              <span aria-hidden="true"> · </span>
              {side.analysis.confirmedCount} confirmed
              <span aria-hidden="true"> · </span>
              {side.analysis.missingCount} missing
            </p>

            <div className="mt-2 flex-1 rounded-md border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm leading-7 whitespace-pre-wrap break-words text-[var(--ink)]">
              {side.analysis.segments.map((seg, i) =>
                seg.isFuzzy ? (
                  <mark key={i} className="mark-fuzzy">
                    {seg.text}
                  </mark>
                ) : (
                  <span key={i}>{seg.text}</span>
                ),
              )}
            </div>

            <button
              type="button"
              onClick={() => onLoadIntoAnalyzer(side.text)}
              className="mt-4 inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--line)] bg-transparent px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Open full brief
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
