interface CopyToastProps {
  visible: boolean;
  message: string;
}

export function CopyToast({ visible, message }: CopyToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-md bg-[var(--toast-bg)] px-4 py-2.5 text-sm font-medium text-[var(--toast-ink)] shadow-lg transition-all duration-200 ${
        visible
          ? 'toast-visible translate-y-0 opacity-100'
          : 'translate-y-3 opacity-0'
      }`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path
          className="toast-tick-path"
          d="M5 12.5l4.5 4.5L19 7.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
        />
      </svg>
      <span className="whitespace-nowrap">{message}</span>
    </div>
  );
}
