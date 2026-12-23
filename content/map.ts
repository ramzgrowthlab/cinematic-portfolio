import area from "./map-area.json";
import { milestones } from "./site";

/* Turns the latitudes and longitudes in site.ts into a road on the map.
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

/** Every point the road passes through, with the optional bends. */
const road = milestones.flatMap(({ lat, lon, via = [] }) => [...via.map(([a, b]) => project(a, b)), project(lat, lon)]);

/** A smooth curve through all of them (Catmull-Rom, written as SVG Béziers). */
export const ROUTE = road.slice(1).reduce((path, [x, y], index) => {
  const [x0, y0] = road[Math.max(0, index - 1)];
  const [x1, y1] = road[index];
  const [x3, y3] = road[Math.min(road.length - 1, index + 2)];
  const curve = [x1 + (x - x0) / 6, y1 + (y - y0) / 6, x - (x3 - x1) / 6, y - (y3 - y1) / 6].map((value) => value.toFixed(1));
  return `${path} C${curve.join(" ")} ${x} ${y}`;
}, `M${road[0].join(" ")}`);

export const PLACES = milestones.flatMap(({ label }, index) => (label ? [{ ...label, at: STOPS[index] }] : []));
