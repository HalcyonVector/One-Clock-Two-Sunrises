// The page follows the current date in India. Add ?date=YYYY-MM-DD to the address to see another day.
import { IST, midnight } from './sun';
const now = new Date(Date.now() + IST * 60000).toISOString().slice(0, 10);
const asked =
  new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('date') ?? '';
const real =
  /^\d{4}-\d\d-\d\d$/.test(asked) &&
  new Date(`${asked}T00:00:00Z`).toJSON()?.slice(0, 10) === asked;
const [y, m, d] = (real ? asked : now).split('-').map(Number);
export const DAY = real ? asked : now;
export const YEAR = y,
  MONTH = m,
  TODAY = midnight(y, m, d);
export const IS_TODAY = !real || asked === now;
