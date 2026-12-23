/**
 * Cuts the career map out of NASA's Blue Marble (public domain).
 *
 *   npm run map -- --west -130 --east -60 --south 20 --north 55
 *
 * It writes public/portfolio/map.webp and content/map-area.json. Your stops use
 * latitude and longitude, so they land in the right place on any map.
 * The first run downloads the 27 MB original once. Use --source <file> to skip that.
 */
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const SOURCE = "https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-topography-bathymetry/july/world.topo.bathy.200407.3x21600x10800.jpg";
// Reads "--west -130" by hand, because Node's own parser refuses values that start with a minus.
const values = {};
for (let i = 2; i < process.argv.length; i += 2) values[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];
const [west, east, south, north] = [values.west ?? "-14", values.east ?? "94", values.south ?? "4", values.north ?? "61"].map(Number);

if (![west, east, south, north].every(Number.isFinite) || west >= east || south >= north || west < -180 || east > 180 || south < -80 || north > 84) {
  console.error("Use degrees with west < east (-180 to 180) and south < north (-80 to 84). Maps across the 180 degree line are not supported.");
  process.exit(1);
}

let source = values.source;
if (!source) {
  source = ".cache/blue-marble.jpg";
  if (!existsSync(source)) {
    console.log("Downloading the NASA original (27 MB, once)...");
    const response = await fetch(SOURCE);
    if (!response.ok) throw new Error(`NASA answered ${response.status}. Download the file yourself and pass it with --source.`);
    mkdirSync(".cache", { recursive: true });
    writeFileSync(source, Buffer.from(await response.arrayBuffer()));
  }
}

const DEGREES = 180 / Math.PI;
const mercator = (lat) => Math.log(Math.tan(Math.PI / 4 + lat / DEGREES / 2)) * DEGREES;
const latitude = (y) => (2 * Math.atan(Math.exp(y / DEGREES)) - Math.PI / 2) * DEGREES;

// The photo reaches past the map on every side, so wide screens never see an edge.
const span = east - west;
const photo = {
  west: Math.max(-180, west - span * 0.352),
  east: Math.min(180, east + span * 0.296),
  north: Math.min(84, north + 13),
  south: Math.max(-80, south - 28),
};
const top = mercator(photo.north);
const tall = top - mercator(photo.south);
const width = 2800;
const height = Math.round((width * tall) / (photo.east - photo.west));

sharp.cache(false);
const open = () => sharp(source, { limitInputPixels: false });
const meta = await open().metadata();
const pixels = meta.width / 360;
const crop = {
  left: Math.round((photo.west + 180) * pixels),
  top: Math.round((90 - photo.north) * pixels),
  width: Math.floor((photo.east - photo.west) * pixels),
  height: Math.floor((photo.north - photo.south) * pixels),
};
const rows = Math.round(crop.height * (width / crop.width) * 2);
const flat = await open().extract(crop).resize(width, rows, { fit: "fill" }).removeAlpha().raw().toBuffer();

// NASA's image spaces latitudes evenly; web maps do not. Move every row to its place.
const output = Buffer.alloc(width * height * 3);
for (let y = 0; y < height; y++) {
  const lat = latitude(top - ((y + 0.5) / height) * tall);
  const row = Math.min(rows - 1.001, Math.max(0, ((photo.north - lat) / (photo.north - photo.south)) * rows - 0.5));
  const above = Math.floor(row) * width * 3;
  const below = above + width * 3;
  const mix = row % 1;
  for (let i = 0; i < width * 3; i++) output[y * width * 3 + i] = flat[above + i] * (1 - mix) + flat[below + i] * mix;
}
await sharp(output, { raw: { width, height, channels: 3 } })
  .modulate({ brightness: 1.28, saturation: 1.12 }).sharpen({ sigma: 0.7 }).webp({ quality: 74, effort: 5 })
  .toFile("public/portfolio/map.webp");

const share = (value, total) => Math.round((value / total) * 100000) / 1000;
const mapTall = mercator(north) - mercator(south);
writeFileSync("content/map-area.json", `${JSON.stringify({
  west, east, south, north,
  photo: { width, height, left: share(photo.west - west, span), top: share(mercator(north) - top, mapTall), scale: share(photo.east - photo.west, span) },
}, null, 2)}\n`);
console.log(`Saved map.webp (${width} x ${height}, ${Math.round(statSync("public/portfolio/map.webp").size / 1024)} KB)`);
