// Print every number quoted in the README and on the page.
import { CITIES, city } from '../src/cities.js';
import { day, midnight } from '../src/sun.js';
const f = (m) => {
  m = Math.round(m);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
};
const iso = (t) => new Date(t + 330 * 6e4).toISOString().slice(0, 10);
const days = (c, from, n) =>
  Array.from({ length: n }, (_, k) => {
    const t = from + k * 864e5;
    return { t, ...day(t, c.lat, c.lon) };
  });
const year = (n) => days(city(n), midnight(2027, 1, 1), 365);
const least = (a, g) => a.reduce((p, x) => (g(x) < g(p) ? x : p));

console.log('\nFirst and last sunrise');
for (const d of [
  [2026, 12, 23],
  [2027, 1, 1],
  [2027, 3, 21],
  [2027, 6, 21],
]) {
  const r = CITIES.map((c) => ({ n: c.name, m: day(midnight(...d), c.lat, c.lon).rise })).sort(
    (a, b) => a.m - b.m,
  );
  console.log(
    d.join('-'),
    r[0].n,
    f(r[0].m),
    'to',
    r.at(-1).n,
    f(r.at(-1).m),
    '| gap',
    Math.round(r.at(-1).m - r[0].m),
    'min | Dong',
    f(r.find((x) => x.n === 'Dong').m),
  );
}
console.log('\nWho holds the first sunrise in 2027');
for (let k = 0, was; k < 365; k++) {
  const t = midnight(2027, 1, 1) + k * 864e5,
    who = least(CITIES, (c) => day(t, c.lat, c.lon).rise).name;
  if (who !== was) console.log(iso(t), who);
  was = who;
}
console.log('\nAverage solar noon, and days with sunrise after 7:00');
for (const n of ['Dong', 'Dibrugarh', 'Kolkata', 'Prayagraj', 'Delhi', 'Mumbai', 'Dwarka']) {
  const y = year(n);
  console.log(
    n.padEnd(12),
    f(y.reduce((s, x) => s + x.noon, 0) / 365),
    y.filter((x) => x.rise > 420).length,
  );
}
console.log('\nWinter 2026-27: earliest sunset, shortest day, latest sunrise');
for (const n of ['Srinagar', 'Delhi', 'Kolkata', 'Mumbai', 'Chennai', 'Kanyakumari']) {
  const w = days(city(n), midnight(2026, 10, 25), 130);
  console.log(
    n.padEnd(12),
    iso(least(w, (x) => x.set).t),
    iso(least(w, (x) => x.set - x.rise).t),
    iso(least(w, (x) => -x.rise).t),
  );
}
console.log('\nOffice hours (to 17:30) after sunset in a year, one clock and two');
for (const n of [
  'Dibrugarh',
  'Kohima',
  'Imphal',
  'Port Blair',
  'Aizawl',
  'Guwahati',
  'Dhubri',
  'Cooch Behar',
  'Kolkata',
]) {
  const shift = city(n).lon > 89 + 52 / 60 ? 60 : 0,
    sum = (s) => Math.round(year(n).reduce((a, x) => a + Math.max(0, 1050 - x.set - s), 0) / 60);
  console.log(n.padEnd(12), sum(0), sum(shift));
}
