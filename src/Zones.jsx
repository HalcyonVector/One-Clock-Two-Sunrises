import { useMemo, useState } from 'react';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Theme } from '@astryxdesign/core/theme';
import { skyTheme } from './theme';
import { city } from './cities';
import { day, midnight } from './sun';
import { hm, useWidth } from './util';
const LINE = 89 + 52 / 60,
  OFFICE = 1050;
const ROWS = [
  'Dibrugarh',
  'Kohima',
  'Imphal',
  'Port Blair',
  'Aizawl',
  'Guwahati',
  'Dhubri',
  'Cooch Behar',
  'Kolkata',
];
export default function Zones() {
  const [z, setZ] = useState('one'),
    [box, w, fit] = useWidth(1100),
    small = w < 640;
  const rows = useMemo(
    () =>
      ROWS.map((n) => {
        const c = city(n),
          east = c.lon > LINE;
        let now = 0,
          then = 0;
        for (let k = 0; k < 365; k++) {
          const s = day(midnight(2027, 1, 1) + k * 864e5, c.lat, c.lon).set;
          now += Math.max(0, OFFICE - s);
          then += Math.max(0, OFFICE - s - (east ? 60 : 0));
        }
        return {
          ...c,
          east,
          now: Math.round(now / 60),
          then: Math.round(then / 60),
          set: day(midnight(2026, 12, 22), c.lat, c.lon).set,
        };
      }),
    [],
  );
  const two = z === 'two',
    step = small ? 78 : 54,
    top = 44,
    L = small ? 0 : 150,
    right = small ? 74 : 190,
    h = top + step * rows.length;
  const X = (m) => L + ((m - 960) / (1110 - 960)) * (w - L - right) + 10,
    cut = rows.findIndex((r) => !r.east),
    E = X(OFFICE);
  const dib = rows[0];
  return (
    <section className="zones">
      <div className="wrap">
        <div className="year-head">
          <h2>
            A second clock would lift {dib.now - dib.then} hours of Dibrugarh’s office year out of
            the dark
          </h2>
          <div>
            <p>
              In 2018 the scientists who keep India’s time proposed setting everything east of 89°
              52′ E one hour ahead.
            </p>
            <Theme theme={skyTheme} mode="dark">
              <SegmentedControl label="Number of clocks" size="lg" value={z} onChange={setZ}>
                <SegmentedControlItem value="one" label="One clock" />
                <SegmentedControlItem value="two" label="Two clocks" />
              </SegmentedControl>
            </Theme>
          </div>
        </div>
        <div ref={box} className={fit}>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={
              `Clock time of sunset on 22 December with ${two ? 'two clocks' : 'one clock'}. ` +
              rows
                .map((r) => `${r.name} ${hm(r.set - 720 + (two && r.east ? 60 : 0))} pm`)
                .join(', ')
            }
          >
            <text className="ax strong" x={E} y={18} textAnchor="middle">
              Office closes 5:30 pm
            </text>
            {!small && (
              <text className="ax strong" x={w} y={18} textAnchor="end">
                Dark office hours a year
              </text>
            )}
            {small && (
              <text className="ax strong" x={w} y={38} textAnchor="end">
                Dark h/yr
              </text>
            )}
            <line className="office" x1={E} x2={E} y1={28} y2={h} />
            {rows.map((r, i) => {
              const y = top + i * step + (small ? 36 : 22),
                dx = X(r.set + 60) - X(r.set),
                on = two && r.east,
                x = X(r.set) + (on ? dx : 0);
              return (
                <g key={r.name}>
                  <text className="town" x={0} y={small ? y - 16 : y + 7}>
                    {r.name}
                  </text>
                  <line className="track" x1={L + 10} x2={w - right + 10} y1={y} y2={y} />
                  <rect
                    className="dark"
                    x={X(r.set)}
                    width={E - X(r.set)}
                    y={y - 7}
                    height={14}
                    style={{
                      transformOrigin: `${E}px 0px`,
                      transform: `scaleX(${Math.max(0, E - x) / (E - X(r.set))})`,
                    }}
                  />
                  <g className="slide" style={{ transform: `translateX(${on ? dx : 0}px)` }}>
                    <circle className="set" cx={X(r.set)} cy={y} r={9} />
                    <text
                      className="ax halo"
                      x={X(r.set)}
                      y={small ? y + 27 : y - 14}
                      textAnchor="middle"
                    >
                      {hm(r.set - 720 + (on ? 60 : 0))}
                    </text>
                  </g>
                  <text className="num" x={w} y={y + 8} textAnchor="end">
                    {two ? r.then : r.now}
                  </text>
                </g>
              );
            })}
            <line
              className="border"
              x1={0}
              x2={w}
              y1={top + cut * step - (small ? 2 : 6)}
              y2={top + cut * step - (small ? 2 : 6)}
            />
          </svg>
        </div>
        <p className="say">
          Places run east to west. Dots mark sunset on 22 December; the thick bar is office time
          after dark. The cost sits at the line: the sun sets a minute apart in Dhubri and Cooch
          Behar, and two clocks would make that {two ? '59 minutes' : 'nearly an hour'}.
        </p>
      </div>
    </section>
  );
}
