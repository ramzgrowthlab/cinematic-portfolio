"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import type { CarPose } from "@/components/three/carGeometry";

const PARKED: CarPose = { dx: -0.25, dy: -1, steer: 0, roll: 0, pitch: 0, travel: 0, brake: 0 };

/**
 * The 3D car, for `vehicle: "car"`. motion/vehicles.ts moves this element along the
 * road and sends a pose for every frame; the 3D scene only draws what it is told.
 */
export function Car() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let active = true;
    let car: Awaited<ReturnType<typeof import("@/components/three/careerCarScene").mountCar>> | null = null;
    let pose = PARKED;

    const onPose = (event: Event) => {
      pose = (event as CustomEvent<CarPose>).detail;
      car?.render(pose);
    };
    window.addEventListener("portfolio:car-pose", onPose);

    const load = async () => {
      try {
        const { mountCar } = await import("@/components/three/careerCarScene");
        const mounted = await mountCar(canvas, "/portfolio/car.glb", site.carPaint);
        if (!active) { mounted.dispose(); return; }
        car = mounted;
        car.render(pose);
        setState("ready");
      } catch {
        // No WebGL, or the model did not arrive: the still picture stays.
        if (active) setState("failed");
      }
    };

    // Hidden (phones, reduced motion) or far away: never fetch the model.
    const watcher = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watcher.disconnect();
      void load();
    }, { rootMargin: "1400px 0px" });
    watcher.observe(canvas);

    return () => {
      active = false;
      watcher.disconnect();
      window.removeEventListener("portfolio:car-pose", onPose);
      car?.dispose();
    };
  }, []);

  return (
    <div className="journey-vehicle journey-vehicle--car" data-journey-vehicle data-state={state} aria-hidden="true">
      <canvas ref={canvasRef} />
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny fallback, shown only without WebGL */}
      {state === "failed" && <img src="/portfolio/car-top.webp" alt="" />}
    </div>
  );
}
