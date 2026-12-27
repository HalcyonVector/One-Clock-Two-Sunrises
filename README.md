# One Clock, Two Sunrises: How Far India's Single Time Zone Drifts from the Real Sun

India runs on one clock across about 28 degrees of longitude, and the sun takes nearly two hours to cross them. So what does 7:00 am mean in Dibrugarh, and what does it mean in Dwarka? This project works out sunrise, solar noon and sunset for 147 Indian places on every day of the year, measures the gap between the clock and the sun in each one, and tests what a proposed second time zone would change. The sun times come from the published NOAA solar equations. They are checked against a separate astronomy library, and the place coordinates are checked against GeoNames.

Built with JavaScript, React, Astryx and hand-drawn SVG and canvas charts, using the NOAA solar equations, Astronomy Engine and GeoNames.

> **What it's for:** seeing how much daylight a shared clock gives or takes away in different parts of India, and checking popular claims about the first sunrise, the shortest day and a second time zone against numbers you can reproduce.

**Live demo:** [halcyonvector.github.io/One-Clock-Two-Sunrises](https://halcyonvector.github.io/One-Clock-Two-Sunrises/)

![Dawn map at 6:40 am on 23 December: 147 places drawn as dots on a sky running from night in the west to daylight in the east, with the sunrise line crossing India and 69 places already in sun](docs/screenshots/dawn-map.png)

![Sunburst of average solar noon: one ray per place, from Dong at 11:02 am on the left to Dwarka at 12:54 pm on the right, with Prayagraj closest to clock noon](docs/screenshots/solar-noon.png)

---

## Disclaimer

This is a personal learning project. The times are **calculated, not observed**, and it is not a source for timekeeping, navigation, prayer times or aviation. It measures daylight only. It does not measure sleep, health, electricity use or productivity, and it does not argue for or against a second time zone.

---

## Findings

All figures are for the 147 places in the dataset. Run `npm run findings` to print them.

- **In winter, India's first sunrise is not in Arunachal Pradesh.** Dong is promoted as the first village in India to see the sun, but Campbell Bay on Great Nicobar is ahead of it from 14 October to the end of February. On 1 January 2027 the sun rises at 5:26 in Campbell Bay and 5:54 in Dong. Being far south matters more than being far east when the sun is low. Dong and nearby Kibithu lead from March to mid-October.
- **Sunrise is spread over more than two hours.** On 23 December 2026 it runs from 5:22 in Campbell Bay to 7:33 in Srinagar, a gap of 132 minutes. On 21 June 2027 the gap is 133 minutes.
- **Clock noon is only solar noon near Prayagraj.** On average the sun peaks at 11:02 in Dong, 12:03 in Prayagraj and 12:54 in Dwarka. In any one place, solar noon also moves by about 31 minutes over the year.
- **The same alarm means different light.** The sun is still down at 7:00 am on 134 days a year in Dwarka, 80 in Mumbai, 70 in Delhi and none in Dibrugarh or Kolkata.
- **Mornings keep getting darker after the shortest day.** The shortest day was 22 December everywhere, but the latest sunrise comes on 8 January in Srinagar and not until 30 January in Kanyakumari. The farther south, the longer the wait.
- **A second time zone would nearly remove dark office hours in the northeast.** Under the proposal by CSIR-NPL (one hour ahead, east of 89° 52' E), office time after sunset falls from 150 to 11 hours a year in Dibrugarh and from 103 to 0 in Guwahati.
- **The cost would sit at the dividing line.** The sun sets about a minute apart in Dhubri and Cooch Behar. With two clocks, that minute would read as 59.

---

## Features

### Dawn Map

- Opens on today's date in India. Drag the clock from 4:00 to 8:00 am, or play it, and watch the sunrise line cross the country today, on 21 March, 21 June or 22 December.
- The background is not an illustration: each point is coloured by the sun's calculated altitude there at that minute.
- There is no drawn border. The places themselves form the shape of the country.

### Solar Noon

- One ray per place, turned one degree for every minute between solar noon and clock noon.
- Pick a place to see its average offset and its swing over the year.

### A Year of Daylight

- Compare any two of the 147 places across the current year, with sunrise, noon and sunset for each day.
- Move along the year by pointer, touch or arrow keys. The headline recalculates for the pair you choose.

### After the Shortest Day

- Earliest sunset and latest sunrise in six cities, set against the solstice. It shows the nearest winter, and its headline changes as each turning point passes.

### One Clock or Two

- Switch between today's single clock and the two-zone proposal, and see sunset and yearly dark office hours change for nine places on either side of the line.

### Full Table

- Sunrise, solar noon and sunset for every place on today's date, ordered east to west.

---

## Data Source

| Source | What it provides | How it is used |
|--------|------------------|----------------|
| [NOAA solar calculation details](https://gml.noaa.gov/grad/solcalc/calcdetails.html) | Equations for the sun's position, after Jean Meeus | Every time on the page |
| [Astronomy Engine](https://github.com/cosinekitty/astronomy) | An independent sun position model | Checking those times |
| [GeoNames](https://www.geonames.org/), through the `all-the-cities` package | Coordinates of 3,502 Indian towns | Checking the place coordinates |
| [CSIR-NPL, 2018](https://npl.csircentral.net/3992/) | The two time zone proposal: the 89° 52' E line and 9:00 to 5:30 office hours | The two-clock comparison |
| [Jagnani, 2024](https://ideas.repec.org/a/tpr/restat/v106y2024i4p983-996.html) | Research linking later sunsets to less sleep for children in India | Background reading only |

**Place list.** The 147 places were chosen to cover every region and the extremes of longitude and latitude. Their coordinates were entered by hand and then compared with GeoNames.

**Matching.** Places are matched to GeoNames by name within 60 km, which stops namesakes from matching (there is a Sagar in both Madhya Pradesh and Karnataka). Renamed cities that GeoNames lists under an older name, such as Prayagraj and Kalaburagi, are matched to the largest town within 25 km.

---

## Tech Stack

| Layer | Tools |
|-------|-------|
| Analysis | JavaScript modules shared by the page and the command-line checks |
| Validation | Astronomy Engine, GeoNames through `all-the-cities` |
| Charts | SVG and canvas, written for this data |
| Interface | React 19, Astryx components with a custom theme |
| Build | Vite, bundled into a single HTML file |

---

## Prerequisites

- Node.js 22 or later
- npm

---

## Quick Start

```bash
npm install
npm run dev
```

Vite prints the local address to open. To build the single-file page into `dist/index.html`:

```bash
npm run build
```

---

## Project Structure

```
├── .github/workflows/pages.yml   Checks, build and deploy
├── index.html
├── vite.config.js
├── prerender.js                Writes the page's text and charts into the built HTML
├── docs/screenshots/
├── scripts/
│   ├── validate.mjs            Sun times against Astronomy Engine
│   ├── check-coordinates.mjs   Place coordinates against GeoNames
│   └── findings.mjs            Prints the figures quoted above
└── src/
    ├── cities.js               The 147 places
    ├── sun.js                  Solar position, sunrise, noon and sunset
    ├── today.js                Today's date in India, or the one in the address
    ├── winter.js               Winter turning points and their headline
    ├── Dawn.jsx                Dawn map
    ├── Noon.jsx                Solar noon sunburst
    ├── Year.jsx                Two places across a year
    ├── Solstice.jsx            Earliest sunset and latest sunrise
    ├── Zones.jsx               One clock or two
    ├── App.jsx                 Page, method notes, table and footer
    ├── Page.jsx                The page in its theme, shared by the build and the browser
    ├── page.css                Imports the files in styles/
    ├── styles/                 The page's styles, by section
    └── themes/                 Astryx theme source and its built files
```

---

## Architecture

There is no server, database or API call. GitHub Pages serves the built file, and a GitHub Actions workflow reruns both checks before each deploy. `cities.js` and `sun.js` hold the data and the method, and both the page and the scripts import them, so the published figures and the charts cannot drift apart.

The build writes the page's text and charts into the HTML, so they show before the script runs. That copy holds the day it was built on. The page reads the current date when it opens, and on any other day it hides the parts that depend on the date until it has worked them out again, so it stays current without a scheduled job. To see another day, add it to the address, for example `?date=2027-06-21`.

For each place and day, the method is:

1. **Solar position:** find the sun's declination and the equation of time for that moment.
2. **Solar noon:** shift 12:00 by the place's distance from 82.5° E (4 minutes per degree) and by the equation of time.
3. **Sunrise and sunset:** find when the sun's centre is 0.833° below the horizon, which allows for the sun's radius and standard refraction, and repeat the step with the position at that time until it settles.
4. **Comparison:** set the result against the clock, office hours or another place.

---

## Testing and Validation

```bash
npm run validate
npm run check:coordinates
```

- **Sun times:** sunrise, solar noon and sunset for 1,533 combinations of place and day across 2027 agree with Astronomy Engine to within 3 seconds. Because the page follows the calendar, sunrise is also spot-checked in 2026, 2028, 2032 and 2036, and stays within 4 seconds. The script fails if any time differs by more than 30 seconds.
- **Coordinates:** 143 of the 147 places agree with GeoNames to within 15 seconds of sunrise, with a median difference of 1 second. GeoNames has no usable entry for the other four. Dong and Campbell Bay were compared with their Wikipedia coordinates instead. Kibithu and Kanyakumari have not been checked.
- **Page:** eight dates (including a leap day and invalid ones), the city menus, reduced-motion behaviour and phone width were checked in a browser. There are no automated interface tests.

---

## Honest Limitations

- **The horizon is assumed flat and at sea level.** In Srinagar, Manali, Dong and other valleys, mountains can hide the sun well after the calculated sunrise. High ground with a clear view can see it earlier.
- **Refraction is a standard value.** Real air can shift sunrise by a minute or more.
- **"First" and "last" mean among these 147 places,** not every village in India.
- **Kibithu's June lead over Dong is under a minute,** smaller than the uncertainty in its unchecked coordinates.
- **Office hours are 9:00 to 5:30 on all 365 days,** weekends and holidays included, so the yearly totals are higher than an office worker would experience.
- **Only daylight is modelled.** Twilight still gives usable light after sunset, and the figures say nothing about energy use, sleep or the difficulty of running two time zones.
- **Averages and office-hour totals use 2027,** and the Findings above quote 2026-27 dates. The page follows today's date everywhere else, so its figures can differ from these by a day or a minute or so.

---

## Suggested Future Features

- **Terrain horizons** from elevation data, to estimate when the sun actually clears the hills in mountain towns.
- **Population weighting,** to show how many people wake before sunrise at a given clock time.
- **Alternative proposals,** such as moving the whole country's clock forward by half an hour.
- **Civil twilight,** to separate dark office hours from dim ones.
- **A date picker** on the page, in place of the `?date=` address.

---

## Author

**Sagnik**

GitHub: [@HalcyonVector](https://github.com/HalcyonVector)

---

## License

MIT License. See [LICENSE](./LICENSE). Free to use, modify, and distribute, with no warranty.
