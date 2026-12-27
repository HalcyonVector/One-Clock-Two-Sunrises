import { useMemo } from 'react';
import { MONTH, TODAY, YEAR } from './today';
import { winter } from './winter';
import { dayName, hm, useWidth } from './util';
export default function Solstice() {
  const [box, w, fit] = useWidth(1100),
    small = w < 640;
  const { N, rows, sol, title } = useMemo(() => winter(YEAR, MONTH, TODAY), []);
  const L = small ? 4 : 150,
    step = small ? 84 : 72,
    top = 58,
    h = top + step * rows.length,
    X = (k) => L + (k / (N - 1)) * (w - L - 60) + (small ? 26 : 0);
  const S = X(sol.k),
    D = (t) => dayName(t).replace(/(\w{3})\w*$/, '$1');
  return (
    <section className="solstice">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="lede">
          Evenings turn first, then the day, then mornings. The farther south, the longer the wait.
        </p>
        <div ref={box} className={fit}>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={rows
              .map(
                (r) =>
                  `${r.name}: earliest sunset ${dayName(r.dusk.t)}, latest sunrise ${dayName(r.dawn.t)}`,
              )
              .join('. ')}
          >
            <line className="sol" x1={S} x2={S} y1={30} y2={h - 14} />
            <text className="ax strong" x={S} y={20} textAnchor="middle">
              Shortest day, {D(sol.t)}
            </text>
            {rows.map((r, i) => {
              const y = top + i * step + (small ? 34 : 22),
                a = X(r.dusk.k),
                b = X(r.dawn.k);
              return (
                <g key={r.name}>
                  <text className="town" x={0} y={small ? y - 24 : y + 7}>
                    {r.name}
                  </text>
                  <line className="gap" x1={a} x2={b} y1={y} y2={y} />
                  <circle className="dusk" cx={a} cy={y} r={9} />
                  <circle className="morn" cx={b} cy={y} r={9} />
                  <text className="ax" x={a} y={y + 28} textAnchor="middle">
                    {D(r.dusk.t)}
                  </text>
                  <text className="ax" x={b} y={y + 28} textAnchor="middle">
                    {D(r.dawn.t)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="say key">
          <i className="k1" /> earliest sunset <i className="k2" /> latest sunrise. In Kanyakumari
          the sun keeps rising later until {dayName(rows.at(-1).dawn.t)}, at{' '}
          {hm(rows.at(-1).dawn.rise)} am.
        </p>
      </div>
    </section>
  );
}
