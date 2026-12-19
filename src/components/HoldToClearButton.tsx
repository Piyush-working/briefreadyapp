import { useCallback, useEffect, useRef, useState } from 'react';

interface HoldToClearButtonProps {
  onCleared: () => void;
  disabled?: boolean;
}

const HOLD_MS = 1000;

export function HoldToClearButton({ onCleared, disabled }: HoldToClearButtonProps) {
  const [progress, setProgress] = useState(0);
  const [label, setLabel] = useState('Hold to clear');
  const holdingRef = useRef(false);
  const startTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  const cancelHold = useCallback(() => {
    holdingRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setProgress(0);
    setLabel('Hold to clear');
  }, []);

  const startHold = useCallback(() => {
    if (disabled || holdingRef.current) return;
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    holdingRef.current = true;
    startTimeRef.current = performance.now();
    setLabel('Clearing…');

    const step = () => {
      if (!holdingRef.current) return;
      const p = Math.min(1, (performance.now() - startTimeRef.current) / HOLD_MS);
      setProgress(p);
      if (p >= 1) {
        holdingRef.current = false;
        rafRef.current = null;
        setLabel('Cleared');
        onCleared();
        resetTimerRef.current = window.setTimeout(() => {
          setProgress(0);
          setLabel('Hold to clear');
        }, 650);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  }, [disabled, onCleared]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  return (
    <button
      type="button"
      disabled={disabled}
      title="Hold for one second to clear"
      onPointerDown={(e) => {
        e.preventDefault();
        startHold();
      }}
      onPointerUp={() => {
        if (holdingRef.current) cancelHold();
      }}
      onPointerLeave={() => {
        if (holdingRef.current) cancelHold();
      }}
      onPointerCancel={() => {
        if (holdingRef.current) cancelHold();
      }}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={() => {
        if (holdingRef.current) cancelHold();
      }}
      onContextMenu={(e) => e.preventDefault()}
      className="relative min-w-[126px] select-none overflow-hidden whitespace-nowrap rounded-md border border-[var(--line)] bg-transparent px-4 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:border-[var(--danger)] hover:text-[var(--danger)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--line)] disabled:hover:text-[var(--muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--danger)]"
      style={{ touchAction: 'manipulation' }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 origin-left"
        style={{
          backgroundColor: 'var(--danger-tint)',
          transform: `scaleX(${progress})`,
          transition: progress === 0 ? 'transform 200ms ease-out' : 'none',
        }}
      />
      <span className="relative">{label}</span>
    </button>
  );
}
