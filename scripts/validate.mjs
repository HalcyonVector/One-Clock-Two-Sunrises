// Cross-check src/sun.js against astronomy-engine, an independent VSOP87 implementation.
import * as A from 'astronomy-engine';
import { CITIES } from '../src/cities.js';
import { day, midnight, sun, altitude } from '../src/sun.js';
let worst = { rise: 0, noon: 0, set: 0, alt: 0 },
  n = 0;
for (let k = 0; k < 365; k += 5)
  for (let i = k % 7; i < CITIES.length; i += 7) {
    const c = CITIES[i],
      t0 = midnight(2027, 1, 1) + k * 864e5,
      o = new A.Observer(c.lat, c.lon, 0),
      s = new Date(t0),
      d = day(t0, c.lat, c.lon);
    const m = (x) => (x.date - t0) / 60000;
    const ref = {
      rise: m(A.SearchRiseSet('Sun', o, 1, s, 1)),
      set: m(A.SearchRiseSet('Sun', o, -1, s, 1)),
      noon: m(A.SearchHourAngle('Sun', o, 0, s, 1).time),
    };
    for (const q in ref) worst[q] = Math.max(worst[q], Math.abs(ref[q] - d[q]) * 60);
    const now = new Date(t0 + 540 * 60000),
      eq = A.Equator('Sun', now, o, true, true),
      h = A.Horizon(now, o, eq.ra, eq.dec, null);
    worst.alt = Math.max(worst.alt, Math.abs(h.altitude - altitude(sun(+now), c.lat, c.lon, 540)));
    n++;
  }
console.log(n, 'city-days. Worst error in seconds (alt in degrees):', worst);
// the page follows today's date, so spot-check other years too, leap years included
let far = 0;
for (const y of [2026, 2028, 2032, 2036])
  for (let k = 0; k < 366; k += 30)
    for (const c of [CITIES[0], CITIES[60], CITIES.at(-1)]) {
      const t0 = midnight(y, 1, 1) + k * 864e5,
        r = A.SearchRiseSet('Sun', new A.Observer(c.lat, c.lon, 0), 1, new Date(t0), 1);
      far = Math.max(far, Math.abs((r.date - t0) / 60000 - day(t0, c.lat, c.lon).rise) * 60);
    }
console.log('Sunrise in 2026 to 2036, worst error in seconds:', far.toFixed(1));
if (far > 30 || Math.max(worst.rise, worst.noon, worst.set) > 30) process.exit(1);
