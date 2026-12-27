// Compare src/cities.js with GeoNames (via the all-the-cities package) and report the timing error.
// Each degree of longitude is 4 minutes of sun, so the offset is given in seconds of solar noon.
import { createRequire } from 'node:module';
import { CITIES } from '../src/cities.js';
import { day, midnight } from '../src/sun.js';
const all = createRequire(import.meta.url)('all-the-cities').filter((c) => c.country === 'IN');
const plain = (s) =>
  s
    .normalize('NFD')
    .replace(/[^a-z]/gi, '')
    .toLowerCase();
const t0 = midnight(2026, 12, 23),
  rows = [],
  missing = [];
for (const c of CITIES) {
  const near = all
    .map((g) => ({ g, lon: g.loc.coordinates[0], lat: g.loc.coordinates[1] }))
    .map((x) => ({
      ...x,
      km: Math.hypot(
        (x.lon - c.lon) * 111.3 * Math.cos((c.lat * Math.PI) / 180),
        (x.lat - c.lat) * 110.6,
      ),
    }));
  const names = (g) => [g.name, ...String(g.altName || '').split(',')].map(plain);
  const same = near
    .filter((x) => names(x.g).includes(plain(c.name)) && x.km < 60)
    .sort((a, b) => a.km - b.km)[0];
  // a namesake elsewhere in India (there is a Sagar in Karnataka too) does not count;
  // renamed or tiny places: fall back to the largest listed town within 25 km
  const m =
    same ?? near.filter((x) => x.km < 25).sort((a, b) => b.g.population - a.g.population)[0];
  if (!m) {
    missing.push(c.name);
    continue;
  }
  const a = day(t0, c.lat, c.lon).rise,
    b = day(t0, m.lat, m.lon).rise;
  rows.push({
    place: c.name,
    geonames: m.g.name,
    byName: !!same,
    km: +m.km.toFixed(1),
    seconds: Math.round(Math.abs(a - b) * 60),
    lat: +m.lat.toFixed(2),
    lon: +m.lon.toFixed(2),
  });
}
rows.sort((a, b) => b.km - a.km);
const named = rows.filter((r) => r.byName),
  s = named.map((r) => r.seconds).sort((a, b) => a - b);
console.log(
  `${named.length} matched by name, ${rows.length - named.length} by nearest town, ${missing.length} not listed: ${missing.join(', ')}`,
);
console.log(
  `Sunrise difference, matched by name: median ${s[s.length >> 1]} s, worst ${s.at(-1)} s`,
);
console.table(rows.filter((r) => r.km > 6 || !r.byName));
if (s.at(-1) > 60) process.exit(1);
