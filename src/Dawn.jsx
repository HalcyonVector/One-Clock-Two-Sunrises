import { useEffect, useMemo, useRef, useState } from 'react';
import { Slider } from '@astryxdesign/core/Slider';
import { Button } from '@astryxdesign/core/Button';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Theme } from '@astryxdesign/core/theme';
import { skyTheme } from './theme';
import { CITIES } from './cities';
import { altitude, day, midnight, sun } from './sun';
import { IS_TODAY, TODAY, YEAR } from './today';
import { dayName, hm, span, still, useWidth } from './util';

const DATES = {
  now: TODAY,
  mar: midnight(YEAR, 3, 21),
  jun: midnight(YEAR, 6, 21),
  dec: midnight(YEAR, 12, 22),
};
const sunrises = (t0) =>
  CITIES.map((c) => ({ ...c, rise: day(t0, c.lat, c.lon).rise })).sort((a, b) => a.rise - b.rise);
// the opening sweep starts just before the first sunrise and stops when about half the places have sun
const OPEN = sunrises(TODAY),
  HALF = Math.round(OPEN[Math.floor(OPEN.length / 2)].rise),
  EARLY = Math.max(240, Math.floor(OPEN[0].rise) - 5);
const START = 240,
  END = 480;
// sky colour by the sun's altitude in degrees
const SKY = [
  [-18, 27, 18, 48],
  [-12, 48, 29, 74],
  [-7, 104, 45, 88],
  [-3.5, 178, 66, 82],
  [-0.8, 232, 122, 72],
  [3, 247, 183, 92],
  [9, 250, 220, 150],
  [25, 249, 238, 206],
];
function sky(a) {
  if (a <= SKY[0][0]) return SKY[0].slice(1);
  for (let i = 1; i < SKY.length; i++)
    if (a < SKY[i][0]) {
      const p = SKY[i - 1],
        q = SKY[i],
        k = (a - p[0]) / (q[0] - p[0]);
      return [1, 2, 3].map((j) => p[j] + (q[j] - p[j]) * k);
    }
  return SKY.at(-1).slice(1);
}
const LABELS = {
  Dong: 't',
  Kolkata: 'r',
  Delhi: 'r',
  Mumbai: 'l',
  Dwarka: 'l',
  Srinagar: 'l',
  Chennai: 'r',
  Kanyakumari: 'l',
  'Port Blair': 'l',
  'Campbell Bay': 'l',
  Prayagraj: 'b',
};

export default function Dawn() {
  const [key, setKey] = useState('now'),
    [t, setT] = useState(HALF),
    [play, setPlay] = useState(false);
  const [box, w, fit] = useWidth(700),
    cv = useRef(null);
  const t0 = DATES[key],
    s = sun(t0 + t * 60000);
  const rises = useMemo(() => sunrises(t0), [t0]);
  const first = rises[0],
    last = rises.at(-1),
    up = rises.filter((c) => c.rise <= t).length;

  // equirectangular, true to scale at 21 degrees north; India fills the box, sky fills the rest
  const h = w < 560 ? Math.round(w * 1.12) : Math.max(560, Math.min(760, Math.round(w * 0.98)));
  const k = Math.min(h / 32.5, w / 31.5),
    kx = k * 0.934,
    x0 = (w - 28.5 * kx) / 2 - 68.6 * kx,
    y0 = h / 2 + 21 * k;
  const bright = altitude(s, 7, 82, t) > -2.2;
  const X = (lon) => x0 + lon * kx,
    Y = (lat) => y0 - lat * k;

  useEffect(() => {
    const W = 90,
      H = Math.round((90 * h) / w),
      c = cv.current;
    c.width = W;
    c.height = H;
    const g = c.getContext('2d'),
      im = g.createImageData(W, H);
    for (let j = 0, p = 0; j < H; j++)
      for (let i = 0; i < W; i++) {
        const lon = (((i + 0.5) / W) * w - x0) / kx,
          lat = (y0 - ((j + 0.5) / H) * h) / k;
        const rgb = sky(altitude(s, lat, lon, t));
        im.data[p++] = rgb[0];
        im.data[p++] = rgb[1];
        im.data[p++] = rgb[2];
        im.data[p++] = 255;
      }
    g.putImageData(im, 0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the scale values follow w and h, the sun's position follows t0
  }, [t, t0, w, h]);

  useEffect(() => {
    if (!play) return;
    let id,
      last = performance.now(),
      acc = t;
    const step = (now) => {
      acc += Math.min(now - last, 60) * 0.022;
      last = now;
      if (acc >= END) {
        setT(END);
        setPlay(false);
        return;
      }
      setT(Math.round(acc));
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- t is only the starting point; adding it would restart every frame
  }, [play]);
  useEffect(() => {
    if (!still()) {
      setT(EARLY);
      setPlay(true);
    }
  }, []);
  // the opening sweep stops where the country is split in half
  const intro = useRef(true);
  useEffect(() => {
    if (intro.current && play && t >= HALF) {
      intro.current = false;
      setPlay(false);
    }
  }, [t, play]);

  // sunrise line: where the sun's upper edge meets the horizon at this minute
  const line = useMemo(() => {
    const pts = [];
    for (let lat = 3; lat <= 40; lat += 1) {
      let a = 40,
        b = 130;
      for (let i = 0; i < 26; i++) {
        const m = (a + b) / 2;
        if (altitude(s, lat, m, t) > -0.833) b = m;
        else a = m;
      }
      pts.push(`${X(a).toFixed(1)},${Y(lat).toFixed(1)}`);
    }
    return pts.join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the scale values follow w and h, the sun's position follows t0
  }, [t, t0, w]);

  return (
    <header className="dawn">
      <div className="dawn-side">
        <h1>India keeps one clock and two sunrises</h1>
        <p className="lede">
          {key === 'now' && IS_TODAY ? `Today, ${dayName(t0)},` : `On ${dayName(t0)},`} {first.name}{' '}
          sees the sun {span(last.rise - first.rise)} before {last.name}.
        </p>
        <Theme theme={skyTheme} mode="dark">
          <div className="controls">
            <p className="clock">
              <span>{hm(t)}</span> <small>am, Indian Standard Time</small>
            </p>
            <Slider
              label="Clock time"
              isLabelHidden
              value={t}
              min={START}
              max={END}
              step={1}
              onChange={(v) => {
                intro.current = false;
                setPlay(false);
                setT(v);
              }}
              formatValue={(v) => `${hm(v)} am`}
              valueDisplay="none"
            />
            <p className="count">
              The sun is up in <strong>{up}</strong> of {rises.length} places.
            </p>
            <div className="row">
              <Button
                label={play ? 'Pause' : 'Play the dawn'}
                variant="primary"
                size="lg"
                onClick={() => {
                  intro.current = false;
                  if (!play && t >= END) setT(START);
                  setPlay(!play);
                }}
              />
              <SegmentedControl label="Date" size="lg" value={key} onChange={setKey}>
                <SegmentedControlItem
                  value="now"
                  label={IS_TODAY ? 'Today' : dayName(TODAY).replace(/(\w{3})\w*$/, '$1')}
                />
                <SegmentedControlItem value="mar" label="21 Mar" />
                <SegmentedControlItem value="jun" label="21 Jun" />
                <SegmentedControlItem value="dec" label="22 Dec" />
              </SegmentedControl>
            </div>
          </div>
        </Theme>
      </div>
      <div
        className={fit ? 'dawn-map unmeasured' : 'dawn-map'}
        ref={box}
        style={fit ? undefined : { height: h }}
      >
        <canvas ref={cv} aria-hidden="true" />
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-label={`Map of ${rises.length} Indian places at ${hm(t)} am on ${dayName(t0)}. The sun is up in ${up}.`}
        >
          <line
            className={bright ? 'meridian day' : 'meridian'}
            x1={X(82.5)}
            x2={X(82.5)}
            y1={0}
            y2={h}
          />
          <polyline className="sunline" points={line} />
          {rises.map((c) => {
            const on = c.rise <= t;
            return (
              <circle
                key={c.name}
                className={on ? 'place on' : 'place'}
                cx={X(c.lon)}
                cy={Y(c.lat)}
                r={on ? 4.2 : 2.4}
              >
                <title>{`${c.name}: sunrise ${hm(c.rise)} am`}</title>
              </circle>
            );
          })}
          {rises
            .filter((c) => LABELS[c.name] && (w > 480 || !['Prayagraj', 'Dwarka'].includes(c.name)))
            .map((c) => {
              const p = LABELS[c.name],
                light = altitude(s, c.lat, c.lon + (p === 'l' ? -2 : p === 'r' ? 2 : 0), t) > -2.2;
              return (
                <text
                  key={c.name}
                  className={light ? 'lab day' : 'lab'}
                  x={X(c.lon) + (p === 'l' ? -9 : p === 'r' ? 9 : 0)}
                  y={Y(c.lat) + (p === 't' ? -11 : p === 'b' ? 20 : 5)}
                  textAnchor={p === 'l' ? 'end' : p === 'r' ? 'start' : 'middle'}
                >
                  {c.name}
                </text>
              );
            })}
          <text className={bright ? 'lab day' : 'lab'} x={X(82.5) - 8} y={h - 34} textAnchor="end">
            82.5° E, the meridian
          </text>
          <text className={bright ? 'lab day' : 'lab'} x={X(82.5) - 8} y={h - 15} textAnchor="end">
            the clock is set to
          </text>
        </svg>
      </div>
      <p className="mapnote">
        Large dark dots have sunrise behind them; small pale ones are waiting. The curve is the
        sunrise line. There is no border here: the places draw the country. Dong is known for
        India’s first sunrise, yet Campbell Bay gets it from mid-October to the end of February.
      </p>
    </header>
  );
}
