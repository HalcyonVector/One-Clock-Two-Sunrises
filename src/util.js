import { useEffect, useRef, useState } from 'react';
export const hm = (m) => {
  m = Math.round(m);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
};
export const span = (m) => {
  m = Math.round(m);
  const h = Math.floor(m / 60);
  return h ? `${h}\u00a0h ${m % 60}\u00a0min` : `${m}\u00a0min`;
};
export const dayName = (t, year) =>
  new Date(t).toLocaleDateString('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'long',
    ...(year && { year: 'numeric' }),
  });
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// charts are drawn at their real pixel width, so type never scales; the built page uses `start` until the box is measured
export function useWidth(start = 1000) {
  const ref = useRef(null),
    [w, set] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => set(Math.round(e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w || start, w ? undefined : 'unmeasured'];
}
