import { useEffect, useRef, useState } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Adds the "in" class when an element scrolls into view.
export function useReveal() {
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    const watch = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => seen.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { seen.disconnect(); mo.disconnect(); };
  }, []);
}

// Which section is in the middle of the screen.
export function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => spy.disconnect();
  }, [ids]);
  return active;
}

// 0 → 1 as the page scrolls.
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return p;
}

// Counts up from 0 when the element becomes visible.
export function useCountUp(target, decimals = 0, ms = 1400) {
  const ref = useRef(null);
  const [val, setVal] = useState(reduced() ? target : 0);
  useEffect(() => {
    if (reduced()) return undefined;
    let raf;
    const counter = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      counter.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / ms);
        setVal(target * (1 - (1 - k) ** 3));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    if (ref.current) counter.observe(ref.current);
    return () => { counter.disconnect(); cancelAnimationFrame(raf); };
  }, [target, ms]);
  return [ref, val.toFixed(decimals)];
}

// Cycles through words with a typing effect.
export function useTyping(words, { type = 85, erase = 40, hold = 1600 } = {}) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduced()) return undefined;
    let w = 0, c = words[0].length, del = true, timer;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setText(word.slice(0, c));
      let wait = del ? erase : type;
      if (!del && c === word.length) { del = true; wait = hold; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, 2000);
    return () => clearTimeout(timer);
  }, [words, type, erase, hold]);
  return text;
}
