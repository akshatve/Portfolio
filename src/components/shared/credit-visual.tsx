'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { EASE_EDITORIAL, cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks/use-media-query';

/**
 * Interactive panel for the Credit Card Default Predictor.
 *
 * The project's central finding, in four beats: a cohort of customers, the
 * ones who were late last month (the easy ones), the defaulters revealed —
 * half of them never late — and the model's riskiest tenth of the not-late
 * group, where the hidden ones concentrate. Beside it, the decision the
 * score feeds: expected value per customer as more people are called.
 *
 * Illustrative. The grid is a fixed, hand-set layout chosen to carry the
 * proportions Akshat reports; it is not the test set, and the value curves
 * are geometry, not plotted output. The captions quote his stated figures.
 */

const COLS = 15;
const ROWS = 4;
const CELLS = COLS * ROWS;

/** Late in the latest month — the customers any model spots easily. */
const LATE = new Set([3, 9, 14, 21, 26, 33, 38, 44, 50, 55, 58]);
/** Customers who went on to default. Roughly half are outside LATE. */
const DEFAULT = new Set([3, 14, 26, 33, 44, 50, 58, 7, 19, 29, 41, 47, 53]);
/** The model's riskiest slice of the not-late group. */
const TOP = new Set([7, 19, 24, 36, 52, 59]);

type Phase = 0 | 1 | 2 | 3;
const LAST: Phase = 3;

const CAPTIONS: Record<Phase, string> = {
  0: 'Test customers · 22% default',
  1: 'Late last month · the easy ones',
  2: '48% of defaulters were never late',
  3: 'Riskiest tenth: 31% default · 14% base',
};

const STEP_MS = 2000;
const HOLD_MS = 3200;

/** Expected value per customer as the call list grows — shape, not data. */
const MODEL_CURVE = 'M16,112 C46,72 60,44 84,40 S140,58 188,96';
const RULE_CURVE = 'M16,118 C48,88 66,62 92,58 S144,78 188,110';

export function CreditVisual({ active }: { active: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>(0);
  const d = (s: number) => (reduced ? 0 : s);

  useEffect(() => {
    if (!active) {
      setPhase(0);
      return;
    }
    if (reduced) {
      setPhase(LAST);
      return;
    }
    const id = window.setTimeout(
      () => setPhase((p) => ((p >= LAST ? 0 : p + 1) as Phase)),
      phase >= LAST ? HOLD_MS : STEP_MS,
    );
    return () => window.clearTimeout(id);
  }, [active, reduced, phase]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-navy-900/40 p-5">
      <div className="flex h-full flex-col">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-[8.5px] uppercase tracking-metadata text-beige-500">
            The hidden defaulters
          </p>
          <p className="font-mono text-[8.5px] uppercase tracking-wide2 text-gold">
            AUC 0.778
          </p>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 grid-cols-12 gap-5">
          {/* ── cohort grid ── */}
          <div className="col-span-7 flex flex-col justify-between">
            <div
              className="grid gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
              aria-hidden
            >
              {Array.from({ length: CELLS }, (_, i) => {
                const late = LATE.has(i);
                const defaulted = DEFAULT.has(i);
                const ringed = phase === LAST && TOP.has(i);
                const litLate = phase >= 1 && late;
                const litDefault = phase >= 2 && defaulted;
                return (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: d(0.5),
                      delay: d((i % COLS) * 0.012 + Math.floor(i / COLS) * 0.03),
                      ease: EASE_EDITORIAL,
                    }}
                    className={cn(
                      'aspect-square w-full transition-all duration-700',
                      litDefault
                        ? 'bg-gold'
                        : litLate
                          ? 'bg-beige-200/35'
                          : 'bg-beige-200/10',
                      ringed && 'outline outline-1 outline-offset-[2px] outline-gold/70',
                    )}
                  />
                );
              })}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wide2 text-beige-500">
                <span className="block size-1.5 bg-beige-200/35" />
                Late
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wide2 text-beige-500">
                <span className="block size-1.5 bg-gold" />
                Defaulted
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wide2 text-beige-500">
                <span className="block size-1.5 outline outline-1 outline-offset-[1px] outline-gold/70" />
                Model&rsquo;s riskiest tenth
              </span>
            </div>

            <motion.p
              key={phase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: d(0.55), ease: EASE_EDITORIAL }}
              className="mt-1.5 font-mono text-[9px] uppercase tracking-wide2 text-beige-200"
            >
              {CAPTIONS[phase]}
            </motion.p>
          </div>

          {/* ── who to call ── */}
          <div className="col-span-5 flex min-h-0 flex-col">
            <p className="font-mono text-[8px] uppercase tracking-wide2 text-beige-500">
              Who to call · assumed costs
            </p>
            <svg viewBox="0 0 200 140" className="mt-1 min-h-0 w-full flex-1" aria-hidden>
              <defs>
                <clipPath id="credit-reveal">
                  <motion.rect
                    x="0"
                    y="0"
                    height="140"
                    initial={{ width: 16 }}
                    animate={{ width: 16 + ((188 - 16) * phase) / LAST }}
                    transition={{ duration: d(1.1), ease: EASE_EDITORIAL }}
                  />
                </clipPath>
              </defs>

              {[40, 76, 112].map((y) => (
                <line key={y} x1="10" x2="196" y1={y} y2={y} stroke="rgba(232,222,200,0.06)" />
              ))}

              {/* ghosts of both curves */}
              <path d={RULE_CURVE} fill="none" stroke="rgba(232,222,200,0.08)" strokeWidth="1" />
              <path d={MODEL_CURVE} fill="none" stroke="rgba(232,222,200,0.08)" strokeWidth="1" />

              <g clipPath="url(#credit-reveal)">
                <path
                  d={RULE_CURVE}
                  fill="none"
                  stroke="rgba(232,222,200,0.45)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <path d={MODEL_CURVE} fill="none" stroke="#c9a227" strokeWidth="1.4" />
              </g>

              {phase >= 2 && (
                <>
                  <motion.circle
                    cx="84"
                    cy="40"
                    r="2.6"
                    fill="#c9a227"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: d(0.5), ease: EASE_EDITORIAL }}
                  />
                  <text
                    x="92"
                    y="36"
                    fill="rgba(201,162,39,0.95)"
                    style={{ font: '6.5px ui-monospace, monospace', letterSpacing: '0.08em' }}
                  >
                    MODEL NT$843
                  </text>
                </>
              )}
              {phase >= 1 && (
                <text
                  x="16"
                  y="132"
                  fill="rgba(232,222,200,0.5)"
                  style={{ font: '6.5px ui-monospace, monospace', letterSpacing: '0.08em' }}
                >
                  RULE NT$816
                </text>
              )}
              <text
                x="188"
                y="132"
                textAnchor="end"
                fill="rgba(232,222,200,0.35)"
                style={{ font: '6.5px ui-monospace, monospace', letterSpacing: '0.08em' }}
              >
                CALLED →
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
