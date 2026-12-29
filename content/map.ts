import area from "./map-area.json";
import { milestones, site } from "./site";

/* Turns the latitudes and longitudes in site.ts into a route on the map.
   To show another part of the world, run `npm run map` (see the README). */

const DEGREES = 180 / Math.PI;
const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + lat / DEGREES / 2)) * DEGREES;

const WIDTH = 1200;
const unit = WIDTH / (area.east - area.west);
const top = mercator(area.north);

export const MAP = { width: WIDTH, height: Math.round((top - mercator(area.south)) * unit) };
export const PHOTO = area.photo;

export type Point = readonly [number, number];
const project = (lat: number, lon: number): Point => [
  Math.round((lon - area.west) * unit * 10) / 10,
  Math.round((top - mercator(lat)) * unit * 10) / 10,
];

/** One stop per milestone, in the same order. */
export const STOPS: readonly Point[] = milestones.map(({ lat, lon }) => project(lat, lon));

/** The plane: each flight is an arc that bows towards the north. `bend` sets how much: 0 is straight. */
const flights = milestones.slice(1).map(({ bend = 0.22 }, index) => {
  const [ax, ay] = STOPS[index];
  const [bx, by] = STOPS[index + 1];
  const [dx, dy] = [bx - ax, by - ay];
  const side = dx <= 0 ? 1 : -1;
  const lift = (bend * 4) / 3;
  const pull = (share: number): Point => [ax + dx * share + side * dy * lift, ay + dy * share - side * dx * lift];
  return { pull, end: STOPS[index + 1], length: Math.hypot(dx, dy) };
});

const flightPath = flights.reduce((path, { pull, end }) => {
  const points = [...pull(0.25), ...pull(0.75), ...end].map((value) => value.toFixed(1));
  return `${path} C${points.join(" ")}`;
}, `M${STOPS[0].join(" ")}`);

/** The road: one smooth curve through every stop and `via` point (Catmull-Rom, written as SVG Béziers). */
const road = milestones.flatMap(({ lat, lon, via = [] }) => [...via.map(([a, b]) => project(a, b)), project(lat, lon)]);
const roadPath = road.slice(1).reduce((path, [x, y], index) => {
  const [x0, y0] = road[Math.max(0, index - 1)];
  const [x1, y1] = road[index];
  const [x3, y3] = road[Math.min(road.length - 1, index + 2)];
  const curve = [x1 + (x - x0) / 6, y1 + (y - y0) / 6, x - (x3 - x1) / 6, y - (y3 - y1) / 6].map((value) => value.toFixed(1));
  return `${path} C${curve.join(" ")} ${x} ${y}`;
}, `M${road[0].join(" ")}`);

export const ROUTE = site.vehicle === "car" ? roadPath : flightPath;

/** Phones show the plane parked in the middle of the longest flight. */
export const REST: Point = (() => {
  const longest = flights.reduce((best, flight, index) => (flight.length > flights[best].length ? index : best), 0);
  if (!flights.length) return STOPS[0];
  const [[ax, ay], [bx, by], one, two] = [STOPS[longest], STOPS[longest + 1], flights[longest].pull(0.25), flights[longest].pull(0.75)];
  return [(ax + 3 * one[0] + 3 * two[0] + bx) / 8, (ay + 3 * one[1] + 3 * two[1] + by) / 8];
})();

export const PLACES = milestones.flatMap(({ label }, index) => (label ? [{ ...label, at: STOPS[index] }] : []));
