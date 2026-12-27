// The winter to show: the one just past until June, the coming one from July.
import { day, midnight } from './sun.js';
import { city } from './cities.js';
const ROWS = ['Srinagar', 'Delhi', 'Kolkata', 'Mumbai', 'Chennai', 'Kanyakumari'],
  N = 87;
export function winter(year, month, today) {
  const from = midnight(month < 7 ? year - 1 : year, 11, 10);
  const rows = ROWS.map((n) => {
    const c = city(n),
      d = Array.from({ length: N }, (_, k) => ({
        k,
        t: from + k * 864e5,
        ...day(from + k * 864e5, c.lat, c.lon),
      }));
    const least = (g) => d.reduce((p, x) => (g(x) < g(p) ? x : p));
    return {
      ...c,
      dusk: least((x) => x.set),
      dawn: least((x) => -x.rise),
      short: least((x) => x.set - x.rise),
    };
  });
  const sol = rows[0].short,
    north = rows[0],
    south = rows.at(-1);
  // north turns last in the evening and first in the morning; the south does the opposite
  const title =
    today === sol.t
      ? 'Today is the shortest day, yet mornings will keep getting darker'
      : today > sol.t && today < north.dawn.t
        ? 'The shortest day has passed, yet mornings are still getting darker'
        : today > sol.t && today < south.dawn.t
          ? 'The shortest day is long past, yet southern mornings are still getting darker'
          : today > north.dusk.t && today < sol.t
            ? 'The shortest day is still ahead, yet evenings are already getting longer'
            : today > south.dusk.t && today < sol.t
              ? 'The shortest day is still ahead, yet southern evenings are already getting longer'
              : 'The shortest day has neither the latest sunrise nor the earliest sunset';
  return { from, N, rows, sol, title };
}
