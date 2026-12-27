import { useMemo, useState } from 'react';
import { CITIES } from './cities';
import { day, midnight } from './sun';
import { hm, useWidth } from './util';

const NAMED = [
  'Dong',
  'Dibrugarh',
  'Guwahati',
  'Kolkata',
  'Bhubaneswar',
  'Prayagraj',
  'Chennai',
  'Delhi',
  'Mumbai',
  'Bhuj',
  'Dwarka',
];
const FEW = ['Dong', 'Guwahati', 'Kolkata', 'Prayagraj', 'Delhi', 'Mumbai', 'Dwarka'];
export default function Noon() {
  const [box, w, fit] = useWidth(1100),
    [pick, setPick] = useState('Prayagraj');
  const data = useMemo(
    () =>
      CITIES.map((c) => {
        let lo = 1e9,
          hi = 0,
          sum = 0;
        for (let k = 0; k < 365; k++) {
          const n = day(midnight(2027, 1, 1) + k * 864e5, c.lat, c.lon).noon;
          lo = Math.min(lo, n);
          hi = Math.max(hi, n);
          sum += n;
        }
        return { ...c, lo, hi, mean: sum / 365 };
      }),
    [],
  );
  const small = w < 640,
    names = small ? FEW : NAMED;
  // one degree of turn per minute of clock time; 12:00 points straight up
  const pad = small ? 58 : 110,
    R = Math.min((w / 2 - pad) / 0.87, 430),
    cx = w / 2,
    cy = R + (small ? 52 : 64),
    r0 = R * 0.3,
    h = cy + 6;
  const P = (m, r) => {
    const a = ((m - 720) * Math.PI) / 180;
    return [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
  };
  const wedge = (a, b, r1, r2) => {
    const p = [P(a, r1), P(a, r2), P(b, r2), P(b, r1)].map((q) =>
      q.map((v) => v.toFixed(1)).join(' '),
    );
    return `M${p[0]}L${p[1]}A${r2} ${r2} 0 0 1 ${p[2]}L${p[3]}A${r1} ${r1} 0 0 0 ${p[0]}Z`;
  };
  const c = data.find((d) => d.name === pick),
    off = Math.round(c.mean - 720);
  return (
    <section className="noon">
      <div className="wrap">
        <h2>Twelve o’clock is only noon near Prayagraj</h2>
        <p className="lede">
          Each ray points to the clock time when the sun is highest over one place. One degree is
          one minute.
        </p>
        <div ref={box} className={fit ? 'burst unmeasured' : 'burst'}>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label="Sunburst of average solar noon by place, from 11:02 am at Dong to 12:54 pm at Dwarka"
          >
            <path className="swing" d={wedge(c.lo, c.hi, r0, R)} />
            {data.map((d) => {
              const [x1, y1] = P(d.mean, r0),
                [x2, y2] = P(d.mean, names.includes(d.name) ? R : R * 0.86);
              return (
                <line
                  key={d.name}
                  className={
                    d.name === pick ? 'ray hot' : names.includes(d.name) ? 'ray big' : 'ray'
                  }
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                />
              );
            })}
            <path
              className="disc"
              d={`M${cx - r0 + 8} ${cy}A${r0 - 8} ${r0 - 8} 0 0 1 ${cx + r0 - 8} ${cy}Z`}
            />
            {(small ? [720] : [660, 690, 720, 750, 780]).map((m) => {
              const [x, y] = P(m, r0 - (small ? 22 : 30));
              return (
                <text key={m} className="hour" x={x} y={y + 5} textAnchor="middle">
                  {hm(m > 779 ? m - 720 : m)}
                </text>
              );
            })}
            {names.map((n) => {
              const d = data.find((q) => q.name === n),
                [x, y] = P(d.mean, R + 12),
                s = Math.sin(((d.mean - 720) * Math.PI) / 180);
              return (
                <text
                  key={n}
                  className={n === pick ? 'end hot' : 'end'}
                  x={x}
                  y={y + (Math.abs(s) < 0.2 ? -2 : 5)}
                  textAnchor={s < -0.12 ? 'end' : s > 0.12 ? 'start' : 'middle'}
                >
                  {n}
                </text>
              );
            })}
          </svg>
        </div>
        <div className="picker" role="group" aria-label="Show one place">
          {names.map((n) => (
            <button key={n} type="button" aria-pressed={n === pick} onClick={() => setPick(n)}>
              {n}
            </button>
          ))}
        </div>
        <p className="say" aria-live="polite">
          In <strong>{pick}</strong> the sun peaks at {hm(c.mean > 779 ? c.mean - 720 : c.mean)} on
          average,{' '}
          {off === 0
            ? 'on the dot'
            : `${Math.abs(off)} minutes ${off < 0 ? 'before' : 'after'} the clock says noon`}
          . The pale wedge is its swing over the year, {Math.round(c.hi - c.lo)} minutes, caused by
          Earth’s tilt and oval orbit.
        </p>
      </div>
    </section>
  );
}
