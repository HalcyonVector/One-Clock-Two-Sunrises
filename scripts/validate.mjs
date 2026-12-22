// Cross-check src/sun.js against astronomy-engine, an independent VSOP87 implementation.
import * as A from 'astronomy-engine';
import { CITIES } from '../src/cities.js';
import { day, midnight, sun, altitude } from '../src/sun.js';
let worst = { rise: 0, noon: 0, set: 0, alt: 0 }, n = 0;
for (let k = 0; k < 365; k += 5) for (let i = k % 7; i < CITIES.length; i += 7) {
  const c = CITIES[i], t0 = midnight(2027, 1, 1) + k * 864e5, o = new A.Observer(c.lat, c.lon, 0), s = new Date(t0), d = day(t0, c.lat, c.lon);
  const m = (x) => (x.date - t0) / 60000;
  const ref = { rise: m(A.SearchRiseSet('Sun', o, 1, s, 1)), set: m(A.SearchRiseSet('Sun', o, -1, s, 1)), noon: m(A.SearchHourAngle('Sun', o, 0, s, 1).time) };
  for (const q in ref) worst[q] = Math.max(worst[q], Math.abs(ref[q] - d[q]) * 60);
  const now = new Date(t0 + 540 * 60000), eq = A.Equator('Sun', now, o, true, true), h = A.Horizon(now, o, eq.ra, eq.dec, null);
  worst.alt = Math.max(worst.alt, Math.abs(h.altitude - altitude(sun(+now), c.lat, c.lon, 540))); n++;
}
console.log(n, 'city-days. Worst error in seconds (alt in degrees):', worst);
if (Math.max(worst.rise, worst.noon, worst.set) > 30) process.exit(1);
