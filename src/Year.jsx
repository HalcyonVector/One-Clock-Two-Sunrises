import { useMemo, useState } from 'react';
import { Selector } from '@astryxdesign/core/Selector';
import { CITIES, city } from './cities';
import { day, midnight } from './sun';
import { TODAY, YEAR } from './today';
import { dayName, hm, span, useWidth } from './util';

const t0 = midnight(YEAR, 1, 1),
  N = Math.round((midnight(YEAR + 1, 1, 1) - t0) / 864e5),
  LAST = N - 1,
  NOW = Math.round((TODAY - t0) / 864e5);
const names = CITIES.map((c) => c.name).sort();
const year = (n) => {
  const c = city(n);
  return Array.from({ length: N }, (_, k) => day(t0 + k * 864e5, c.lat, c.lon));
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export default function Year() {
  const [a, setA] = useState('Dibrugarh'),
    [b, setB] = useState('Dwarka'),
    [k, setK] = useState(NOW),
    [box, w, fit] = useWidth(1100);
  const A = useMemo(() => year(a), [a]),
    B = useMemo(() => year(b), [b]);
  const L = 48,
    h = w < 640 ? 420 : 520,
    top = 12,
    bot = 34;
  const X = (i) => L + (i / LAST) * (w - L - 4),
    Y = (m) => top + ((m - 225) / (1200 - 225)) * (h - top - bot);
  const path = (d, q) =>
    d.map((s, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(s[q]).toFixed(1)}`).join('');
  const band = (d) =>
    path(d, 'rise') +
    d
      .map((_, i) => {
        const j = LAST - i;
        return `L${X(j).toFixed(1)} ${Y(d[j].set).toFixed(1)}`;
      })
      .join('') +
    'Z';
  const late = (d) => d.filter((s) => s.rise > 420).length;
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setK(Math.max(0, Math.min(LAST, Math.round(((e.clientX - r.left - L) / (w - L - 4)) * LAST))));
  };
  const key = (e) => {
    const s = { ArrowLeft: -1, ArrowRight: 1, PageDown: -30, PageUp: 30 }[e.key];
    if (s) {
      e.preventDefault();
      setK(Math.max(0, Math.min(LAST, k + s)));
    }
  };
  return (
    <section className="year">
      <div className="wrap">
        <div className="year-head">
          <h2>
            {late(B) === late(A)
              ? `${a} and ${b} wake to the same light`
              : `The sun is still down at 7 am on ${Math.max(late(A), late(B))} days in ${late(B) > late(A) ? b : a}, and ${Math.min(late(A), late(B)) || 'never'} in ${late(B) > late(A) ? a : b}`}
          </h2>
          <div className="row">
            <div className="who a">
              <Selector
                label="Filled band"
                options={names}
                value={a}
                onChange={setA}
                hasSearch
                size="lg"
              />
            </div>
            <div className="who b">
              <Selector
                label="Outlined band"
                options={names}
                value={b}
                onChange={setB}
                hasSearch
                size="lg"
              />
            </div>
          </div>
        </div>
        <div ref={box} className={fit}>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            tabIndex={0}
            role="slider"
            aria-label="Day of the year"
            aria-valuemin={1}
            aria-valuemax={N}
            aria-valuenow={k + 1}
            aria-valuetext={`${dayName(t0 + k * 864e5)}: ${a} ${hm(A[k].rise)} to ${hm(A[k].set)}, ${b} ${hm(B[k].rise)} to ${hm(B[k].set)}`}
            onPointerMove={move}
            onPointerDown={move}
            onKeyDown={key}
          >
            <path className="band" d={band(A)} />
            <path className="edge" d={path(B, 'rise')} />
            <path className="edge" d={path(B, 'set')} />
            <path className="mid" d={path(A, 'noon')} />
            <path className="mid b" d={path(B, 'noon')} />
            {[240, 420, 720, 1020, 1200].map((m) => (
              <g key={m}>
                <line className="grid" x1={L} x2={w} y1={Y(m)} y2={Y(m)} />
                <text className="ax" x={0} y={Y(m) + 5}>
                  {m === 720
                    ? 'noon'
                    : `${m > 720 ? m / 60 - 12 : m / 60} ${m < 720 ? 'am' : 'pm'}`}
                </text>
              </g>
            ))}
            {MONTHS.map(
              (m, i) =>
                (w > 640 || i % 2 === 0) && (
                  <text key={m} className="ax" x={X((i * N) / 12)} y={h - 8}>
                    {m}
                  </text>
                ),
            )}
            <line className="cross" x1={X(k)} x2={X(k)} y1={top} y2={h - bot} />
            {[A, B].map((d, i) =>
              ['rise', 'set'].map((q) => (
                <circle key={i + q} className={i ? 'pt b' : 'pt'} cx={X(k)} cy={Y(d[k][q])} r={5} />
              )),
            )}
          </svg>
        </div>
        <p className="say">
          <strong>{dayName(t0 + k * 864e5, true)}.</strong> {a}: up {hm(A[k].rise)} am, down{' '}
          {hm(A[k].set - 720)} pm. {b}: up {hm(B[k].rise)} am, down {hm(B[k].set - 720)} pm. The two
          inner lines are their real noons, {span(Math.abs(B[k].noon - A[k].noon))} apart.
        </p>
      </div>
    </section>
  );
}
