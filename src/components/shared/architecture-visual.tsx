'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/use-media-query';

/**
 * Interactive panel for FinSavoir.
 *
 * Traces one request through the decoupled architecture described in the
 * project's own documentation: the Next.js client calls the FastAPI service,
 * which reads its cache and PostgreSQL, pulls live market data, asks the AI
 * layer for a summary, then answers. A pulse travels each hop in turn, the
 * node it reaches lights up, and the client fills with a rendered page once
 * the response lands.
 *
 * Decorative. The ticker and the steps illustrate the flow; the document
 * states no timings or figures, so nothing here asserts a measurement.
 */

const GOLD = (a: number) => `rgba(216,192,138,${a})`;
const BEIGE = (a: number) => `rgba(232,222,200,${a})`;
const IVORY = (a: number) => `rgba(243,236,220,${a})`;
const MONO = '7px ui-monospace, SFMono-Regular, Menlo, monospace';

/** Node keys, laid out as fractions of the diagram area. */
const NODES = {
  client: { x: 0.1, y: 0.5, w: 58, h: 42, title: 'CLIENT', sub: 'Next.js' },
  api: { x: 0.5, y: 0.5, w: 58, h: 42, title: 'FASTAPI', sub: 'Python' },
  db: { x: 0.9, y: 0.5, w: 66, h: 38, title: 'POSTGRES', sub: 'SQLAlchemy' },
  market: { x: 0.5, y: 0.08, w: 68, h: 30, title: 'MARKET DATA', sub: 'yfinance' },
  ai: { x: 0.5, y: 0.93, w: 68, h: 30, title: 'AI LAYER', sub: 'OpenAI · Groq' },
} as const;

type NodeKey = keyof typeof NODES;

/** One hop per step: from, to, caption. */
const STEPS: { from: NodeKey; to: NodeKey; label: string }[] = [
  { from: 'client', to: 'api', label: 'GET /company/AAPL' },
  { from: 'api', to: 'db', label: 'Query company + financials' },
  { from: 'db', to: 'api', label: 'Cached rows returned' },
  { from: 'api', to: 'market', label: 'Fetch live prices · async' },
  { from: 'market', to: 'api', label: 'Quotes + news feed' },
  { from: 'api', to: 'ai', label: 'Summarise filings' },
  { from: 'ai', to: 'api', label: 'AI summary ready' },
  { from: 'api', to: 'client', label: 'JSON response · render' },
];

const STEP_MS = 900;
const CYCLE = STEPS.length * STEP_MS + 1200; // trailing pause on the rendered page

export function ArchitectureVisual({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    /** Node centres in pixels, inset so labels stay inside the panel. */
    const place = (k: NodeKey) => {
      const n = NODES[k];
      const left = 40;
      const right = w - 44;
      const top = 42;
      const bottom = h - 34;
      return { ...n, cx: left + (right - left) * n.x, cy: top + (bottom - top) * n.y };
    };

    const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    const edge = (from: ReturnType<typeof place>, to: ReturnType<typeof place>) => {
      // Leave the boxes from the side that faces the other node.
      const dx = to.cx - from.cx;
      const dy = to.cy - from.cy;
      const horizontal = Math.abs(dx) > Math.abs(dy);
      const a = horizontal
        ? { x: from.cx + Math.sign(dx) * (from.w / 2), y: from.cy }
        : { x: from.cx, y: from.cy + Math.sign(dy) * (from.h / 2) };
      const b = horizontal
        ? { x: to.cx - Math.sign(dx) * (to.w / 2), y: to.cy }
        : { x: to.cx, y: to.cy - Math.sign(dy) * (to.h / 2) };
      return { a, b };
    };

    const roundRect = (x: number, y: number, bw: number, bh: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + bw, y, x + bw, y + bh, r);
      ctx.arcTo(x + bw, y + bh, x, y + bh, r);
      ctx.arcTo(x, y + bh, x, y, r);
      ctx.arcTo(x, y, x + bw, y, r);
      ctx.closePath();
    };

    const draw = (elapsed: number) => {
      const t = reduced ? STEPS.length * STEP_MS : elapsed % CYCLE;
      const idx = Math.min(STEPS.length - 1, Math.floor(t / STEP_MS));
      const local = Math.min(1, (t - idx * STEP_MS) / STEP_MS);
      const done = t >= STEPS.length * STEP_MS; // response landed, page rendered
      const step = STEPS[idx];

      const keys = Object.keys(NODES) as NodeKey[];
      const pos = Object.fromEntries(keys.map((k) => [k, place(k)])) as Record<
        NodeKey,
        ReturnType<typeof place>
      >;

      ctx.clearRect(0, 0, w, h);

      // ── connectors ──
      const links: [NodeKey, NodeKey][] = [
        ['client', 'api'],
        ['api', 'db'],
        ['api', 'market'],
        ['api', 'ai'],
      ];
      links.forEach(([f, to]) => {
        const { a, b } = edge(pos[f], pos[to]);
        const live =
          !done && ((step.from === f && step.to === to) || (step.from === to && step.to === f));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = live ? GOLD(0.5) : BEIGE(0.13);
        ctx.lineWidth = live ? 1.2 : 1;
        ctx.setLineDash(live ? [] : [3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // ── nodes ──
      keys.forEach((k) => {
        const n = pos[k];
        const lit = !done && (step.from === k || step.to === k);
        const arrived = !done && step.to === k && local > 0.75;
        const x = n.cx - n.w / 2;
        const y = n.cy - n.h / 2;

        if (arrived) {
          // brief halo as the request lands
          const g = (local - 0.75) / 0.25;
          roundRect(x - 4 * g, y - 4 * g, n.w + 8 * g, n.h + 8 * g, 6);
          ctx.strokeStyle = GOLD(0.45 * (1 - g));
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        roundRect(x, y, n.w, n.h, 4);
        ctx.fillStyle = 'rgba(5,11,20,0.92)';
        ctx.fill();
        ctx.strokeStyle = lit ? GOLD(0.75) : BEIGE(0.28);
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.font = MONO;
        ctx.fillStyle = lit ? GOLD(0.95) : BEIGE(0.6);
        ctx.fillText(n.title, n.cx, n.cy - (k === 'client' && done ? 2 : n.h / 2 - 13));
        ctx.fillStyle = BEIGE(0.4);
        ctx.fillText(n.sub, n.cx, n.cy - (k === 'client' && done ? -8 : n.h / 2 - 24));

        // the client renders the page once the response lands
        if (k === 'client' && done) {
          const bars = [0.74, 0.5, 0.62];
          bars.forEach((frac, i) => {
            const bw = (n.w - 16) * frac;
            const by = n.cy + 2 + i * 5;
            ctx.fillStyle = i === 0 ? GOLD(0.75) : BEIGE(0.3);
            ctx.fillRect(n.cx - (n.w - 16) / 2, by, bw, 2);
          });
        }
      });

      // ── request pulse ──
      if (!done) {
        const { a, b } = edge(pos[step.from], pos[step.to]);
        const e = easeInOut(local);
        const px = a.x + (b.x - a.x) * e;
        const py = a.y + (b.y - a.y) * e;
        for (let k = 4; k >= 0; k -= 1) {
          const tt = Math.max(0, e - k * 0.05);
          const tx = a.x + (b.x - a.x) * tt;
          const ty = a.y + (b.y - a.y) * tt;
          ctx.beginPath();
          ctx.fillStyle = GOLD((1 - k / 5) * 0.9);
          ctx.arc(tx, ty, k === 0 ? 2.6 : 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.fillStyle = GOLD(0.18);
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── caption ──
      ctx.textAlign = 'left';
      ctx.font = MONO;
      ctx.fillStyle = BEIGE(0.4);
      ctx.fillText('REQUEST TRACE', 10, h - 9);
      ctx.textAlign = 'right';
      ctx.fillStyle = done ? IVORY(0.85) : GOLD(0.9);
      ctx.fillText((done ? 'Page rendered · SSR' : step.label).toUpperCase(), w - 10, h - 9);
    };

    fit();

    if (reduced) {
      draw(0);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      draw(now - start);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(fit);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [active, reduced]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-navy-900/40">
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />

      <div className="pointer-events-none relative flex items-baseline justify-between p-4">
        <p className="font-mono text-[8.5px] uppercase tracking-metadata text-beige-500">
          Decoupled architecture
        </p>
        <p className="font-mono text-[8.5px] uppercase tracking-wide2 text-gold">Dockerised</p>
      </div>
    </div>
  );
}
