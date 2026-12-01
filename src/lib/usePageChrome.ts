import { useEffect, useRef, useState } from 'react';
import { RAIL } from '../data/content';

/**
 * Page-wide effects from the design: scroll progress bar, section rail,
 * custom cursor (mouse devices only) and the "play when visible" triggers.
 */
export function usePageChrome() {
  const railRef = useRef<HTMLElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const [tops, setTops] = useState<string[]>(() => RAIL.map((_, i) => `${(i / (RAIL.length - 1)) * 100}%`));
  const [active, setActive] = useState(0);
  const [curLabel, setCurLabel] = useState('');

  useEffect(() => {
    const railEl = railRef.current!, trackEl = trackRef.current!;
    const ringEl = ringRef.current!, dotEl = dotRef.current!;
    const thumbEl = thumbRef.current!, fillEl = fillRef.current!, pctEl = pctRef.current!;
    const doc = document.documentElement;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const events = new AbortController();
    const { signal } = events;

    // ---- cursor
    let x = -200, y = -200, rx = -200, ry = -200, hover = 0, hoverTarget = 0, down = 0, press = 0, shown = false;
    const hideCursor = () => {
      shown = false;
      dotEl.style.opacity = ringEl.style.opacity = '0';
    };
    if (fine) {
      window.addEventListener('pointermove', e => {
        x = e.clientX; y = e.clientY;
        if (!shown) {
          shown = true;
          dotEl.style.opacity = ringEl.style.opacity = '1';
          document.querySelector('.pf')?.classList.add('cur-on');
          if (reduce) { rx = x; ry = y; }
        }
        const el = (e.target as Element).closest?.('a,button,[data-cursor],input,textarea,select,label');
        const field = !!el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
        const label = el && !field ? el.getAttribute('data-cursor') || '' : '';
        hoverTarget = el && !field ? 1 : 0;
        ringEl.style.opacity = field ? '.25' : '1';
        ringEl.classList.toggle('lab', !!label);
        setCurLabel(label);
      }, { passive: true, signal });
      document.addEventListener('pointerleave', hideCursor, { signal });
      window.addEventListener('pointerdown', () => { down = 1; }, { signal });
      window.addEventListener('pointerup', () => { down = 0; }, { signal });
    }

    // ---- draggable section rail
    let dragging = false;
    const seek = (e: PointerEvent) => {
      const r = trackEl.getBoundingClientRect();
      const f = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      window.scrollTo({ top: f * (doc.scrollHeight - doc.clientHeight), behavior: 'instant' });
    };
    trackEl.addEventListener('pointerdown', e => {
      if ((e.target as Element).closest('.srail-tick')) return;
      dragging = true;
      railEl.classList.add('drag');
      trackEl.setPointerCapture(e.pointerId);
      seek(e);
      e.preventDefault();
    }, { signal });
    trackEl.addEventListener('pointermove', e => { if (dragging) seek(e); }, { signal });
    const endDrag = () => { dragging = false; railEl.classList.remove('drag'); };
    trackEl.addEventListener('pointerup', endDrag, { signal });
    trackEl.addEventListener('pointercancel', endDrag, { signal });

    // ---- per-frame updates
    let raf = 0, tick = 0, lastY = -1, movedAt = 0, lastTops = '';
    const loop = (now: number) => {
      if (fine && shown) {
        const k = reduce ? 1 : 0.18;
        rx += (x - rx) * k; ry += (y - ry) * k;
        hover += (hoverTarget - hover) * 0.2; press += (down - press) * 0.3;
        const size = 40 * (1 + 1.4 * hover) * (1 - 0.15 * press);
        ringEl.style.width = ringEl.style.height = `${size}px`;
        ringEl.style.transform = `translate(${rx - size / 2}px,${ry - size / 2}px)`;
        dotEl.style.transform = `translate(${x - 3}px,${y - 3}px) scale(${1 - 0.6 * hover})`;
      }

      const max = doc.scrollHeight - doc.clientHeight;
      const fraction = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.width = `${(fraction * 100).toFixed(2)}%`;
      const height = trackEl.clientHeight;
      thumbEl.style.transform = `translateY(${(fraction * (height - thumbEl.offsetHeight)).toFixed(1)}px)`;
      fillEl.style.height = `${(fraction * height).toFixed(1)}px`;
      pctEl.textContent = String(Math.round(fraction * 100)).padStart(2, '0');
      if (Math.abs(window.scrollY - lastY) > 1) { lastY = window.scrollY; movedAt = now; }
      railEl.classList.toggle('live', now - movedAt < 1200 || dragging);

      if (tick % 10 === 0) {
        document.querySelectorAll('.mp:not(.go), .skb:not(.go), .edu:not(.go)').forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.85 && r.bottom > 0) el.classList.add('go');
        });
      }
      if (tick % 6 === 0) {
        let current = 0;
        RAIL.forEach((s, i) => {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) current = i;
        });
        setActive(current);
      }
      if (tick % 45 === 0) {
        const next = RAIL.map((s, i) => {
          const el = document.getElementById(s.id);
          if (!el || max <= 0) return `${(i / (RAIL.length - 1)) * 100}%`;
          const top = el.getBoundingClientRect().top + window.scrollY;
          return `${Math.min(100, Math.max(0, (top / max) * 100)).toFixed(2)}%`;
        });
        if (next.join() !== lastTops) { lastTops = next.join(); setTops(next); }
      }
      tick++;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      events.abort();
    };
  }, []);

  const railTicks = tops.map((top, i) => ({
    href: `#${RAIL[i].id}`, label: RAIL[i].label, num: `0${i}`, top, on: i === active ? 'on' : '',
  }));

  return { railRef, pctRef, trackRef, fillRef, thumbRef, ringRef, dotRef, railTicks, curLabel };
}
