import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ darkMode, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={darkMode}
      aria-label="Toggle dark theme"
      onClick={onToggle}
      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 pr-3 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <span
        aria-hidden="true"
        className="relative flex h-5 w-10 items-center rounded-full bg-[var(--surface-subtle)] p-0.5 ring-1 ring-inset ring-[var(--line)]"
      >
        <Sun
          className={`relative z-10 ml-0.5 h-3 w-3 transition-opacity duration-150 ${
            darkMode ? 'opacity-35' : 'opacity-100 text-[var(--ink)]'
          }`}
        />
        <Moon
          className={`relative z-10 ml-auto mr-0.5 h-3 w-3 transition-opacity duration-150 ${
            darkMode ? 'opacity-100 text-[var(--ink)]' : 'opacity-35'
          }`}
        />
        <span
          className="clarity-fill pointer-events-none absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-[var(--surface)] shadow-xs ring-1 ring-black/10 dark:ring-white/20"
          style={{
            transform: darkMode ? 'translateX(20px)' : 'translateX(0px)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </span>
      <span>{darkMode ? 'Dark' : 'Light'}</span>
    </button>
  );
}
