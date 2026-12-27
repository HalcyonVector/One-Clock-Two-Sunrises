// Solar position after Meeus, "Astronomical Algorithms" ch. 25, as used by the NOAA Solar Calculator.
// Every time is minutes after midnight, Indian Standard Time (UTC+5:30).
const R = Math.PI / 180;
export const IST = 330;
export const H0 = -0.833; // sun's upper edge on a sea-level horizon, with standard refraction

// UTC epoch ms at 00:00 IST
export const midnight = (y, m, d) => Date.UTC(y, m - 1, d) - IST * 60000;

export function sun(ms) {
  const T = (ms / 86400000 + 2440587.5 - 2451545 + 69 / 86400) / 36525;
  const L = 280.46646 + T * (36000.76983 + T * 0.0003032);
  const M = (357.52911 + T * (35999.05029 - 0.0001537 * T)) * R;
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C =
    Math.sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    Math.sin(2 * M) * (0.019993 - 0.000101 * T) +
    Math.sin(3 * M) * 0.000289;
  const om = (125.04 - 1934.136 * T) * R;
  const lam = (L + C - 0.00569 - 0.00478 * Math.sin(om)) * R;
  const eps = (23.4392911 - 0.0130042 * T + 0.00256 * Math.cos(om)) * R;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
  const y = Math.tan(eps / 2) ** 2,
    l = L * R;
  const eot =
    (4 / R) *
    (y * Math.sin(2 * l) -
      2 * e * Math.sin(M) +
      4 * e * y * Math.sin(M) * Math.cos(2 * l) -
      0.5 * y * y * Math.sin(4 * l) -
      1.25 * e * e * Math.sin(2 * M));
  return { dec, eot }; // radians, minutes
}

// Geometric altitude in degrees of the sun's centre
export function altitude(s, lat, lon, min, zone = IST) {
  const h = ((min + s.eot + 4 * lon - zone) / 4 - 180) * R;
  return (
    Math.asin(
      Math.sin(lat * R) * Math.sin(s.dec) + Math.cos(lat * R) * Math.cos(s.dec) * Math.cos(h),
    ) / R
  );
}

// { rise, noon, set } on the day starting at t0
export function day(t0, lat, lon, h0 = H0) {
  let noon = 720;
  for (let i = 0; i < 3; i++) noon = 720 + IST - 4 * lon - sun(t0 + noon * 60000).eot;
  const edge = (sign) => {
    let t = noon + sign * 360;
    for (let i = 0; i < 6; i++) {
      const s = sun(t0 + t * 60000);
      const c =
        (Math.sin(h0 * R) - Math.sin(lat * R) * Math.sin(s.dec)) /
        (Math.cos(lat * R) * Math.cos(s.dec));
      t = 720 + IST - 4 * lon - s.eot + sign * (Math.acos(c) / R) * 4;
    }
    return t;
  };
  return { rise: edge(-1), noon, set: edge(1) };
}
