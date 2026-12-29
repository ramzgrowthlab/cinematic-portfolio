import type { gsap as Gsap } from "gsap";
import { MAP } from "@/content/map";
import { ELEVATION, VIEW_METRES, WHEELBASE_METRES, type CarPose } from "@/components/three/carGeometry";

/* How each vehicle moves on the career map. The scroll sets a distance along the
   route; the vehicle gets there with its own weight. Add a third one here. */

export type Vehicle = {
  /** Head for this distance along the route. With `jump`, be there at once. */
  go: (distance: number, jump: boolean) => void;
  step: (time: number, delta: number) => void;
  clear: () => void;
};
type Parts = { gsap: typeof Gsap; element: HTMLElement; route: SVGPathElement; map: HTMLElement };

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));
const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export function createPlane({ gsap, element: plane, route, map }: Parts): Vehicle {
  const length = route.getTotalLength();
  const body = plane.querySelector<HTMLElement>("[data-plane-body]");
  const shadow = plane.querySelector<HTMLElement>("[data-plane-shadow]");

  /* The scroll sets where the plane should be; the plane then gets there with
     some weight: it pulls away, follows the arc with its nose and levels out. */
  const sim = { at: 0, speed: 0, tilt: 0, face: 1, lift: 0 };
  let goal = 0;
  let parked = false;
  const draw = () => {
    const point = route.getPointAtLength(sim.at);
    const size = 1 + sim.lift * 0.1;
    gsap.set(route, { strokeDashoffset: length - sim.at });
    gsap.set(plane, { x: (point.x / MAP.width) * map.clientWidth, y: (point.y / MAP.height) * map.clientHeight });
    gsap.set(body, { rotation: (sim.tilt * 180) / Math.PI, scaleX: sim.face * size, scaleY: size });
    gsap.set(shadow, { y: sim.lift * plane.offsetHeight * 0.55, scale: 1 - sim.lift * 0.3, opacity: 1 - sim.lift * 0.55 });
    plane.dataset.placed = "true";
    plane.dataset.flying = Math.abs(sim.speed) > 14 ? "true" : "false";
  };
  const step = (_time: number, delta: number) => {
    if (parked) return;
    const dt = Math.min(delta, 50) / 1000;
    const pull = 6.5;
    // Two half steps keep the spring steady on slow frames.
    for (let i = 0; i < 2; i++) {
      const push = pull * pull * (goal - sim.at) - 2 * pull * sim.speed;
      sim.speed += (push * dt) / 2;
      sim.at += (sim.speed * dt) / 2;
    }
    sim.at = Math.max(0, Math.min(length, sim.at));

    const pace = Math.abs(sim.speed);
    const a = route.getPointAtLength(Math.max(0, sim.at - 16));
    const b = route.getPointAtLength(Math.min(length, sim.at + 16));
    // The picture faces left, so it turns round for eastbound legs and when scrolling back.
    const way = Math.sign(sim.speed) || 1;
    const dx = (b.x - a.x) * way;
    const dy = (b.y - a.y) * way;
    const west = dx <= 0;
    const tilt = clamp(west ? Math.atan2(-dy, -dx) : Math.atan2(dy, dx), 0.4) * clamp01(pace / 90);
    const face = pace > 40 && Math.abs(dx) > 4 ? (west ? 1 : -1) : Math.sign(sim.face) || 1;
    const settle = 1 - Math.exp(-dt * 7);
    sim.tilt += (tilt - sim.tilt) * settle;
    sim.face += (face - sim.face) * settle;
    sim.lift += (clamp01(pace / 160) - sim.lift) * settle;

    if (Math.abs(goal - sim.at) < 0.05 && pace < 0.4 && Math.abs(sim.tilt) + sim.lift + Math.abs(face - sim.face) < 0.006) {
      Object.assign(sim, { at: goal, speed: 0, tilt: 0, face, lift: 0 });
      parked = true;
    }
    draw();
  };

  return {
    step,
    go: (distance, jump) => {
      goal = distance;
      parked = false;
      if (!jump) return;
      Object.assign(sim, { at: goal, speed: 0, tilt: 0, face: 1, lift: 0 });
      draw();
    },
    // Smaller windows show the plane still, placed by CSS.
    clear: () => {
      gsap.set([plane, body, shadow, route], { clearProps: "all" });
      delete plane.dataset.placed;
      delete plane.dataset.flying;
    },
  };
}

export function createCar({ gsap, element: car, route, map }: Parts): Vehicle {
  const length = route.getTotalLength();

  /* The scroll sets where the car should be; the car then gets there like a
     car: it has weight, so it pulls away, leans into bends and brakes. */
  const sim = { at: 0, speed: 0, steer: 0, roll: 0, pitch: 0, brake: 0 };
  let goal = 0;
  let parked = false;
  const heading = (from: number, to: number) => {
    const a = route.getPointAtLength(Math.max(0, from));
    const b = route.getPointAtLength(Math.min(length, to));
    return { dx: b.x - a.x, dy: b.y - a.y };
  };
  const angle = ({ dx, dy }: { dx: number; dy: number }) => Math.atan2(dx, dy / Math.sin(ELEVATION));
  const draw = () => {
    const point = route.getPointAtLength(sim.at);
    const perMetre = (car.offsetWidth / VIEW_METRES) * (MAP.width / Math.max(1, map.clientWidth));
    gsap.set(route, { strokeDashoffset: length - sim.at });
    gsap.set(car, { x: (point.x / MAP.width) * map.clientWidth, y: (point.y / MAP.height) * map.clientHeight });
    car.dataset.placed = "true";
    const { dx, dy } = heading(sim.at - 20, sim.at + 20);
    const pose: CarPose = { dx, dy, steer: sim.steer, roll: sim.roll, pitch: sim.pitch, brake: sim.brake, travel: sim.at / perMetre };
    window.dispatchEvent(new CustomEvent("portfolio:car-pose", { detail: pose }));
    return perMetre;
  };
  let perMetre = 1;
  const step = (_time: number, delta: number) => {
    if (parked) return;
    const dt = Math.min(delta, 50) / 1000;
    const pull = 6.5;
    let push = 0;
    // Two half steps keep the spring steady on slow frames.
    for (let i = 0; i < 2; i++) {
      push = pull * pull * (goal - sim.at) - 2 * pull * sim.speed;
      sim.speed += (push * dt) / 2;
      sim.at += (sim.speed * dt) / 2;
    }
    sim.at = Math.max(0, Math.min(length, sim.at));

    const before = angle(heading(sim.at - 30, sim.at));
    const after = angle(heading(sim.at, sim.at + 30));
    const inside = sim.at > 30 && sim.at < length - 30;
    const bend = inside ? Math.atan2(Math.sin(after - before), Math.cos(after - before)) / 30 : 0;
    const settle = 1 - Math.exp(-dt * 9);
    const slowing = -push * Math.sign(sim.speed) > 260 && Math.abs(sim.speed) > 12;
    sim.steer += (clamp(Math.atan(bend * WHEELBASE_METRES * perMetre), 0.55) - sim.steer) * settle;
    sim.roll += (clamp((sim.speed * sim.speed * bend) / 15000, 0.085) - sim.roll) * settle;
    sim.pitch += (clamp(-push / 26000, 0.045) - sim.pitch) * settle;
    sim.brake += ((slowing ? 1 : 0) - sim.brake) * settle;

    if (Math.abs(goal - sim.at) < 0.05 && Math.abs(sim.speed) < 0.4 && Math.abs(sim.pitch) + Math.abs(sim.roll) + sim.brake < 0.004) {
      Object.assign(sim, { at: goal, speed: 0, roll: 0, pitch: 0, brake: 0 });
      parked = true;
    }
    perMetre = draw();
  };

  return {
    step,
    go: (distance, jump) => {
      goal = distance;
      parked = false;
      if (!jump) return;
      Object.assign(sim, { at: goal, speed: 0, steer: 0, roll: 0, pitch: 0, brake: 0 });
      perMetre = draw();
    },
    clear: () => {
      gsap.set([car, route], { clearProps: "all" });
      delete car.dataset.placed;
    },
  };
}
