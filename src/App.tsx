import { useCallback, useEffect, useRef, useState } from 'react';
import { Copy } from 'lucide-react';
import {
  analyzeRequest,
  BRIEF_SECTIONS,
  buildMarkdownBrief,
  type AnalysisResult,
  type BriefFields,
  type BriefSectionMeta,
} from './lib/analyzer';
import { ALL_SAMPLES, TAGLINES, VAGUE_VS_CLEAR_DEMO, type SampleItem } from './lib/samples';
import { ClarityMeter } from './components/ClarityMeter';
import { BriefSectionCard } from './components/BriefSectionCard';
import { HoldToClearButton } from './components/HoldToClearButton';
import { ComparePanel } from './components/ComparePanel';
import { SampleLibrary } from './components/SampleLibrary';
import { CopyToast } from './components/CopyToast';
import { ThemeToggle } from './components/ThemeToggle';

function pickRandomTagline(current?: string): string {
  const choices = current ? TAGLINES.filter((t) => t !== current) : TAGLINES;
  return choices[Math.floor(Math.random() * choices.length)];
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('briefready-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [activeView, setActiveView] = useState<'analyzer' | 'compare' | 'samples'>('analyzer');
  const [tagline, setTagline] = useState<string>(() => TAGLINES[0]);
  const [inputText, setInputText] = useState<string>(ALL_SAMPLES[0].text);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(ALL_SAMPLES[0].id);
  const [analysis, setAnalysis] = useState<AnalysisResult>(() => analyzeRequest(ALL_SAMPLES[0].text));
  const [fields, setFields] = useState<BriefFields>(() => analyzeRequest(ALL_SAMPLES[0].text).fields);
  const [hasBrief, setHasBrief] = useState<boolean>(true);
  const [analysisKey, setAnalysisKey] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string>('Copied to clipboard!');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const [isTypingSample, setIsTypingSample] = useState<boolean>(false);

  const toastTimerRef = useRef<number | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const outputRef = useRef<HTMLDivElement | null>(null);

  const stopTyping = useCallback(() => {
    if (typingTimerRef.current !== null) {
      window.clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    setIsTypingSample(false);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('briefready-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in sandboxed iframes
    }
  }, [darkMode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (typingTimerRef.current !== null) {
        window.clearInterval(typingTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((msg = 'Copied to clipboard!') => {
    setToastMessage(msg);
    setToastVisible(false);
    requestAnimationFrame(() => {
      setToastVisible(true);
    });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }, []);

  const copyText = useCallback(
    (text: string, label = 'Copied!') => {
      const fallbackCopy = () => {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand('copy');
          showToast(label);
        } catch {
          showToast('Copy failed — select text manually');
        }
        document.body.removeChild(area);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(label),
          fallbackCopy,
        );
      } else {
        fallbackCopy();
      }
    },
    [showToast],
  );

  const runAnalysis = useCallback(
    (text: string, shouldScroll = false) => {
      const trimmed = text.trim();
      if (trimmed.length < 10) {
        inputRef.current?.focus();
        showToast('Paste a slightly longer client request first');
        return;
      }
      const next = analyzeRequest(trimmed);
      setAnalysis(next);
      setFields(next.fields);
      setHasBrief(true);
      setAnalysisKey((k) => k + 1);
      if (shouldScroll) {
        window.setTimeout(() => {
          outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      }
    },
    [showToast],
  );

  const handleSelectSample = useCallback(
    (sample: SampleItem) => {
      stopTyping();
      setInputText(sample.text);
      setActiveSampleId(sample.id);
      setActiveView('analyzer');
      runAnalysis(sample.text, true);
    },
    [runAnalysis, stopTyping],
  );

  const handleTrySample = useCallback(() => {
    stopTyping();
    const candidates = ALL_SAMPLES.filter((s) => s.id !== activeSampleId);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || ALL_SAMPLES[0];
    setActiveSampleId(chosen.id);
    setActiveView('analyzer');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setInputText(chosen.text);
      runAnalysis(chosen.text, true);
      return;
    }

    setInputText('');
    setIsTypingSample(true);
    inputRef.current?.focus();

    let cursor = 0;
    const total = chosen.text.length;
    const stepSize = Math.max(2, Math.ceil(total / 40));

    typingTimerRef.current = window.setInterval(() => {
      cursor = Math.min(total, cursor + stepSize);
      setInputText(chosen.text.slice(0, cursor));
      if (cursor >= total) {
        if (typingTimerRef.current !== null) {
          window.clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
        setIsTypingSample(false);
        runAnalysis(chosen.text, false);
        showToast(`Loaded “${chosen.label}”`);
      }
    }, 16);
  }, [activeSampleId, runAnalysis, showToast, stopTyping]);

  const handleClear = useCallback(() => {
    stopTyping();
    setInputText('');
    setActiveSampleId(null);
    setHasBrief(false);
    setTagline((curr) => pickRandomTagline(curr));
    inputRef.current?.focus();
  }, [stopTyping]);

  const handleCopyFullBrief = useCallback(() => {
    if (!hasBrief) {
      inputRef.current?.focus();
      showToast('Create a draft brief first');
      return;
    }
    copyText(buildMarkdownBrief(fields), 'Draft brief copied!');
  }, [copyText, fields, hasBrief, showToast]);

  const handleFieldChange = useCallback(
    (id: BriefSectionMeta['id'], value: string) => {
      setFields((prev) => ({ ...prev, [id]: value }));
    },
    [],
  );

  const handleLoadIntoAnalyzer = useCallback(
    (text: string) => {
      stopTyping();
      setInputText(text);
      setActiveSampleId(null);
      setActiveView('analyzer');
      runAnalysis(text, true);
    },
    [runAnalysis, stopTyping],
  );

  const isViewingVagueBakery =
    inputText.trim() === VAGUE_VS_CLEAR_DEMO.vagueText.trim();

  return (
    <div className="min-h-screen">
      {/* Clean 3-zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('analyzer');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display whitespace-nowrap shrink-0 text-xl font-semibold tracking-tight text-[var(--ink)]"
          >
            BriefReady
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-sm font-medium"
          >
            {(
              [
                ['analyzer', 'Analyzer'],
                ['compare', 'Compare'],
                ['samples', 'Samples'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveView(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`whitespace-nowrap shrink-0 border-b-[1.5px] py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                  activeView === id
                    ? 'border-[var(--ink)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={handleCopyFullBrief}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:text-sm"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy brief
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 sm:pt-12">
        {activeView === 'analyzer' && (
          <div className="space-y-8">
            {/* Editorial heading + theme toggle */}
            <section className="space-y-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <h1 className="font-display text-3xl font-medium leading-[1.12] tracking-tight text-balance text-[var(--ink)] sm:text-[42px]">
                    Turn vague requests into clear briefs.
                  </h1>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--muted)]">
                    {tagline}
                  </p>
                </div>

                <ThemeToggle
                  darkMode={darkMode}
                  onToggle={() => setDarkMode((d) => !d)}
                />
              </div>

              {/* Calm single-sheet request composer */}
              <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
                <label
                  htmlFor="client-request"
                  className="mb-2 block text-xs font-medium text-[var(--muted)]"
                >
                  Client request
                </label>
                <textarea
                  ref={inputRef}
                  id="client-request"
                  rows={5}
                  value={inputText}
                  onChange={(e) => {
                    stopTyping();
                    setInputText(e.target.value);
                    setActiveSampleId(null);
                  }}
                  placeholder="Paste the client’s request here…"
                  className="w-full resize-y rounded-md border border-[var(--line)] bg-[var(--bg)] px-3.5 py-3 text-[15px] leading-relaxed text-[var(--ink)] transition-colors focus:border-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]/20"
                />

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      stopTyping();
                      runAnalysis(inputText, true);
                    }}
                    className="whitespace-nowrap rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    Create draft brief
                  </button>

                  <button
                    type="button"
                    onClick={handleTrySample}
                    className="whitespace-nowrap rounded-md border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {isTypingSample ? 'Typing sample…' : 'Try a sample'}
                  </button>

                  <HoldToClearButton
                    onCleared={handleClear}
                    disabled={!inputText && !hasBrief}
                  />

                  {isViewingVagueBakery && (
                    <button
                      type="button"
                      onClick={() =>
                        handleLoadIntoAnalyzer(VAGUE_VS_CLEAR_DEMO.clearText)
                      }
                      className="whitespace-nowrap text-xs font-medium text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:decoration-[var(--ink)] sm:ml-2"
                    >
                      Try clarified version
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveView('samples')}
                    className="ml-auto whitespace-nowrap text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                  >
                    Browse 34 samples →
                  </button>
                </div>
              </div>
            </section>

            {/* Quiet sample selector strip */}
            <section aria-label="Quick sample requests" className="space-y-2">
              <p className="text-xs font-medium text-[var(--muted)]">
                Quick samples
              </p>
              <div className="flex flex-wrap gap-2">
                {ALL_SAMPLES.slice(0, 6).map((sample) => {
                  const isActive = activeSampleId === sample.id;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => handleSelectSample(sample)}
                      className={`whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        isActive
                          ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--accent-ink)]'
                          : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {sample.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Generated Brief: Clarity + Highlighter + Cohesive Paper Document */}
            {hasBrief && (
              <div ref={outputRef} className="space-y-6 scroll-mt-20">
                <ClarityMeter result={analysis} analysisKey={analysisKey} />

                <section
                  aria-label="Draft project brief"
                  className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-6 py-4 sm:px-8 sm:py-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-4">
                    <h2 className="font-display text-xl font-medium tracking-tight text-[var(--ink)]">
                      Draft project brief
                    </h2>
                    <span className="text-xs text-[var(--muted)]">
                      All sections are editable
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--line)]">
                    {BRIEF_SECTIONS.map((meta) => (
                      <BriefSectionCard
                        key={`${analysisKey}-${meta.id}`}
                        meta={meta}
                        value={fields[meta.id]}
                        onChange={(val) => handleFieldChange(meta.id, val)}
                        onCopy={(val) => copyText(val, `${meta.title} copied!`)}
                      />
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        )}

        {activeView === 'compare' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <ThemeToggle
                darkMode={darkMode}
                onToggle={() => setDarkMode((d) => !d)}
              />
            </div>
            <ComparePanel onLoadIntoAnalyzer={handleLoadIntoAnalyzer} />
          </div>
        )}

        {activeView === 'samples' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <ThemeToggle
                darkMode={darkMode}
                onToggle={() => setDarkMode((d) => !d)}
              />
            </div>
            <SampleLibrary
              activeSampleId={activeSampleId}
              onSelectSample={handleSelectSample}
            />
          </div>
        )}
      </main>

      <footer className="border-t border-[var(--line)] py-6">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-[var(--muted)] sm:px-6">
          <span>BriefReady · Team Expedtioner</span>
          <span>
            Rule-based clarity guide for comparing client requests — edit any box before sending.
          </span>
        </div>
      </footer>

      <CopyToast visible={toastVisible} message={toastMessage} />
    </div>
  );
}
