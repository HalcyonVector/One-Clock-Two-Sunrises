import Dawn from './Dawn.jsx';
import Noon from './Noon.jsx';
import Year from './Year.jsx';
import Solstice from './Solstice.jsx';
import Zones from './Zones.jsx';
import { CITIES } from './cities';
import { day } from './sun';
import { TODAY } from './today';
import { dayName, hm } from './util';
const A = ({ to, children }) => (
  <a href={to} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);
const T = [...CITIES]
  .sort((a, b) => b.lon - a.lon)
  .map((c) => ({ ...c, ...day(TODAY, c.lat, c.lon) }));
export default function App() {
  return (
    <>
      <main>
        <Dawn />
        <Noon />
        <Year />
        <Solstice />
        <Zones />
        <section className="method">
          <div className="wrap cols">
            <div>
              <h2>How far to trust this</h2>
              <p>
                Nothing here was observed. Every time is calculated from latitude, longitude and
                date, then compared with a separate astronomy library across 1,533 city-days of
                2027. The largest gap was 3 seconds.
              </p>
            </div>
            <ul>
              <li>
                Coordinates were entered by hand. Against GeoNames, 143 of the 147 agree to within
                15 seconds of sunrise; the list has no usable entry for Dong, Kibithu, Campbell Bay
                or Kanyakumari.
              </li>
              <li>
                Sunrise assumes a flat sea-level horizon and ordinary air. In Srinagar or Manali,
                mountains can hide the sun much longer.
              </li>
              <li>
                Dates follow today in India. Averages and office-hour totals use 2027, and barely
                change from year to year.
              </li>
              <li>
                “First” and “last” mean among these {CITIES.length} places, not every village.
              </li>
              <li>
                Office hours are 9:00 to 5:30 every day, weekends included. This measures light, not
                sleep, power use or health.
              </li>
            </ul>
          </div>
          <details className="wrap">
            <summary>
              Sunrise, noon and sunset for all {CITIES.length} places on {dayName(TODAY)}
            </summary>
            <div className="scroll" tabIndex={0} role="region" aria-label="Sun times by place">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Place, east to west</th>
                    <th scope="col">Sunrise</th>
                    <th scope="col">Solar noon</th>
                    <th scope="col">Sunset</th>
                  </tr>
                </thead>
                <tbody>
                  {T.map((c) => (
                    <tr key={c.name}>
                      <th scope="row">{c.name}</th>
                      <td>{hm(c.rise)}</td>
                      <td>{hm(c.noon)}</td>
                      <td>{hm(c.set)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </section>
      </main>
      <footer>
        <div className="wrap foot">
          <div>
            <h3>About</h3>
            <p>
              How far one national clock drifts from the sun over {CITIES.length} Indian places. A
              learning project, not a timekeeping or navigation source.{' '}
              <A to="https://github.com/HalcyonVector/One-Clock-Two-Sunrises">Source code</A>
            </p>
          </div>
          <div>
            <h3>Data</h3>
            <ul>
              <li>
                <A to="https://gml.noaa.gov/grad/solcalc/calcdetails.html">
                  NOAA solar calculation details
                </A>
                : the equations behind every time shown
              </li>
              <li>
                <A to="https://github.com/cosinekitty/astronomy">Astronomy Engine</A>: the
                independent check
              </li>
              <li>
                <A to="https://www.geonames.org/">GeoNames</A>: town coordinates used to check ours
              </li>
            </ul>
          </div>
          <div>
            <h3>References</h3>
            <ul>
              <li>
                <A to="https://npl.csircentral.net/3992/">CSIR-NPL, 2018</A>: the two time zone
                proposal, its dividing line and office hours
              </li>
              <li>
                <A to="https://ideas.repec.org/a/tpr/restat/v106y2024i4p983-996.html">
                  Jagnani, 2024
                </A>
                : later sunsets and children’s sleep in India
              </li>
            </ul>
          </div>
          <p className="bar">
            Built by <strong>Sagnik</strong>{' '}
            <A to="https://github.com/HalcyonVector">GitHub @HalcyonVector</A>{' '}
            <A to="https://github.com/HalcyonVector/One-Clock-Two-Sunrises">Repository</A>{' '}
            <A to="https://github.com/HalcyonVector/One-Clock-Two-Sunrises/blob/main/LICENSE">
              MIT License
            </A>
          </p>
        </div>
      </footer>
    </>
  );
}
