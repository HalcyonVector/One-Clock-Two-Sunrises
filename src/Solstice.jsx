import { useMemo } from 'react';
import { city } from './cities';
import { day, midnight } from './sun';
import { dayName, hm, useWidth } from './util';
const from = midnight(2026, 11, 10), N = 87, SOL = midnight(2026, 12, 22);
const ROWS = ['Srinagar', 'Delhi', 'Kolkata', 'Mumbai', 'Chennai', 'Kanyakumari'];
export default function Solstice() {
  const [box, w] = useWidth(1100), small = w < 640;
  const rows = useMemo(() => ROWS.map((n) => {
    const c = city(n), d = Array.from({ length: N }, (_, k) => ({ k, t: from + k * 864e5, ...day(from + k * 864e5, c.lat, c.lon) }));
    return { ...c, dusk: d.reduce((p, x) => (x.set < p.set ? x : p)), dawn: d.reduce((p, x) => (x.rise > p.rise ? x : p)) };
  }), []);
  const L = small ? 4 : 150, step = small ? 84 : 72, top = 58, h = top + step * rows.length, X = (k) => L + k / (N - 1) * (w - L - 60) + (small ? 26 : 0);
  const S = X((SOL - from) / 864e5), D = (t) => dayName(t).replace(/(\w{3})\w*$/, '$1');
  return (
    <section className="solstice">
      <div className="wrap">
        <h2>The shortest day has passed, yet mornings are still getting darker</h2>
        <p className="lede">Evenings turn first, then the day, then mornings. The farther south, the longer the wait.</p>
        <div ref={box}>
          <svg width={w} height={h} role="img" aria-label={rows.map((r) => `${r.name}: earliest sunset ${dayName(r.dusk.t)}, latest sunrise ${dayName(r.dawn.t)}`).join('. ')}>
            <line className="sol" x1={S} x2={S} y1={30} y2={h - 14} /><text className="ax strong" x={S} y={20} textAnchor="middle">Shortest day, 22 Dec</text>
            {rows.map((r, i) => { const y = top + i * step + (small ? 34 : 22), a = X(r.dusk.k), b = X(r.dawn.k); return (
              <g key={r.name}>
                <text className="town" x={0} y={small ? y - 24 : y + 7}>{r.name}</text>
                <line className="gap" x1={a} x2={b} y1={y} y2={y} />
                <circle className="dusk" cx={a} cy={y} r={9} /><circle className="morn" cx={b} cy={y} r={9} />
                <text className="ax" x={a} y={y + 28} textAnchor="middle">{D(r.dusk.t)}</text><text className="ax" x={b} y={y + 28} textAnchor="middle">{D(r.dawn.t)}</text>
              </g>); })}
          </svg>
        </div>
        <p className="say key"><i className="k1" /> earliest sunset <i className="k2" /> latest sunrise. In Kanyakumari the sun keeps rising later until {dayName(rows.at(-1).dawn.t)}, at {hm(rows.at(-1).dawn.rise)} am.</p>
      </div>
    </section>
  );
}
