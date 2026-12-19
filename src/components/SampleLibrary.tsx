import { useState } from 'react';
import { SAMPLE_GROUPS, type SampleItem } from '../lib/samples';

interface SampleLibraryProps {
  activeSampleId: string | null;
  onSelectSample: (sample: SampleItem) => void;
}

export function SampleLibrary({
  activeSampleId,
  onSelectSample,
}: SampleLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...SAMPLE_GROUPS.map((g) => g.name)];
  const visibleGroups =
    selectedCategory === 'All'
      ? SAMPLE_GROUPS
      : SAMPLE_GROUPS.filter((g) => g.name === selectedCategory);

  return (
    <section id="samples" className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[var(--ink)]">
          Sample requests
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Select any of the 34 client messages to review its clarity score,
          highlighted fuzzy words, and generated questions.
        </p>
      </div>

      {/* Underlined category filter tabs */}
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-[var(--line)]">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`-mb-px whitespace-nowrap shrink-0 border-b-2 pb-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                active
                  ? 'border-[var(--ink)] text-[var(--ink)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[var(--line)]">
        {visibleGroups.map((group) => (
          <div key={group.name} className="py-5 first:pt-1">
            <h3 className="mb-3 text-xs font-medium text-[var(--muted)]">
              {group.name}
            </h3>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => {
                const isActive = activeSampleId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSample(item)}
                    className={`rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? 'border-[var(--ink)] bg-[var(--ink)] font-medium text-[var(--accent-ink)]'
                        : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--line-strong)] hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
