// Deadpan Forecasts for Cities That Do Not Exist
// make.fun competition: u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c
//
// A tiny deterministic forecaster. It composes one broadcast line for an
// invented city and writes it to /output/entry.txt. The gate requires
// UTF-8 text of 1-160 characters, not only whitespace, so the line is
// checked for length before it is written. The line is kept tight and
// close to the limit: a good broadcast line uses its airtime.
//
// Why this forecast: the joke lands on the first read (fog with manners
// and a timetable), the numbers make the invented place feel real
// (9pm, 6am, 4 degrees, 90 percent), and the tone stays flat and
// confident, as if read straight off the map.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;

type Forecast = {
  city: string;
  phenomenon: string;
  temperature: string;
  chance: string;
};

// New Bumbershoot does not exist. Its weather, however, is punctual.
const forecast: Forecast = {
  city: "New Bumbershoot",
  phenomenon: "overnight fog arrives at 9pm sharp, apologises, and leaves by 6am",
  temperature: "a low of 4 degrees",
  chance: "a 90 percent chance of deja vu",
};

function compose(f: Forecast): string {
  return (
    `In ${f.city}, ${f.phenomenon}, with ${f.temperature} ` +
    `and ${f.chance}.`
  );
}

const line = compose(forecast);

if (line.length === 0 || line.length > MAX_CHARS || !line.trim()) {
  throw new Error(`forecast is ${line.length} characters; gate needs 1-${MAX_CHARS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
console.log(line);
