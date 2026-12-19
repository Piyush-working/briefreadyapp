import { useEffect, useState } from 'react';
import { type AnalysisResult } from '../lib/analyzer';

interface ClarityMeterProps {
  result: AnalysisResult;
  analysisKey: number;
}

export function ClarityMeter({ result, analysisKey }: ClarityMeterProps) {
  const [fillScale, setFillScale] = useState(0);

  useEffect(() => {
    setFillScale(0);
    let inner = 0;
    const frame = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => {
        setFillScale(Math.max(0.03, result.score / 100));
      });
    });
    return () => {
      cancelAnimationFrame(frame);
      if (inner) cancelAnimationFrame(inner);
    };
  }, [analysisKey, result.score]);

  const hasFuzzy = result.fuzzyTotal > 0;
  const activeTierIndex =
    result.score < 25 ? 0 : result.score < 50 ? 1 : result.score < 75 ? 2 : 3;

  const tiers = [
    { range: '0–24', name: 'Pure fog' },
    { range: '25–49', name: 'Getting clearer' },
    { range: '50–74', name: 'Mostly clear' },
    { range: '75–100', name: 'Crystal clear' },
  ];

  return (
    <section
      aria-label="Clarity score and fuzzy-word highlighter"
      className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--muted)]">Clarity score</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span
              className="font-mono-num text-3xl sm:text-4xl font-semibold tracking-tight"
              style={{ color: result.level.color }}
            >
              {result.score}%
            </span>
            <span className="font-display text-xl sm:text-2xl font-medium tracking-tight text-[var(--ink)]">
              {result.level.label}
            </span>
          </div>
        </div>

        <div className="font-mono-num flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--muted)]">
          <span className="text-[var(--ink)]">{result.confirmedCount} confirmed</span>
          <span aria-hidden="true">·</span>
          <span className="text-[var(--ink)]">{result.unclearCount} unclear</span>
          <span aria-hidden="true">·</span>
          <span className="text-[var(--ink)]">{result.missingCount} missing</span>
        </div>
      </div>

      {/* Precision animated bar (compositor-only scaleX transform) */}
      <div
        className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)] ring-1 ring-inset ring-[var(--line)]"
        role="progressbar"
        aria-valuenow={result.score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Clarity score ${result.score} percent: ${result.level.shortLabel}`}
      >
        <div
          className="clarity-fill h-full w-full origin-left rounded-full"
          style={{
            backgroundColor: result.level.color,
            transform: `scaleX(${fillScale})`,
            transition: 'transform 800ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
        />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
        {tiers.map((tier, idx) => (
          <span
            key={tier.name}
            className={
              idx === activeTierIndex
                ? 'font-medium text-[var(--ink)]'
                : 'opacity-65'
            }
          >
            <span className="font-mono-num">{tier.range}%</span> {tier.name}
          </span>
        ))}
      </div>

      <hr className="my-6 border-[var(--line)]" />

      {/* Fuzzy-word highlighter */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-lg font-medium tracking-tight text-[var(--ink)]">
          Highlighted request
        </h2>
        <p className="text-xs text-[var(--muted)]">
          {hasFuzzy
            ? `${result.fuzzyTotal} vague or hedging ${result.fuzzyTotal === 1 ? 'phrase' : 'phrases'} flagged`
            : 'No fuzzy words found in the request. Nice!'}
        </p>
      </div>

      <div className="mt-3 rounded-md border border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 text-[15px] leading-8 whitespace-pre-wrap break-words text-[var(--ink)]">
        {result.segments.map((seg, i) =>
          seg.isFuzzy ? (
            <mark
              key={i}
              className="mark-fuzzy"
              title={
                seg.kind === 'hedge'
                  ? 'Hedging / uncertain wording'
                  : 'Vague wording'
              }
            >
              {seg.text}
            </mark>
          ) : (
            <span key={i}>{seg.text}</span>
          ),
        )}
      </div>

      {/* Always-visible editorial Client-Speak footnote lines */}
      {hasFuzzy && (
        <div aria-label="Client-speak translations" className="mt-5">
          <p className="text-xs font-medium text-[var(--muted)]">
            Client-speak translator
          </p>
          <ul className="mt-2 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {result.translations.map((item) => (
              <li
                key={item.term}
                className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 py-2 text-[13px]"
              >
                <span className="font-medium text-[var(--ink)]">
                  ‘{item.term}’
                  {item.count > 1 && (
                    <span className="font-mono-num ml-1 text-[11px] text-[var(--muted)]">
                      ×{item.count}
                    </span>
                  )}
                </span>
                <span aria-hidden="true" className="text-[var(--muted)]">
                  =
                </span>
                <span className="text-[var(--muted)]">{item.translation}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
        Tip: get answers to the questions below, paste the updated request with a
        budget, a date, and exact features, and watch the score climb. This score
        is a rough rule-based guide for comparing versions, not a precise grade.
      </p>
    </section>
  );
}
