import Image from "next/image";
import { Car } from "@/components/sections/Car";
import { site } from "@/content/site";

/** The pilot and plane. The propeller is its own layer, behind the nose, so it can spin. */
function Plane({ sizes }: { sizes: string }) {
  return (
    <span className="plane">
      <Image className="plane__propeller" src="/portfolio/plane-propeller.webp" alt="" width={720} height={543} sizes={sizes} />
      <i className="plane__blur" />
      <Image src="/portfolio/plane.webp" alt="" width={720} height={543} sizes={sizes} />
    </span>
  );
}

/** Whichever vehicle is chosen in content/site.ts. motion/vehicles.ts moves it. */
export function JourneyVehicle() {
  if (site.vehicle === "car") return <Car />;
  return (
    <div className="journey-vehicle" data-journey-vehicle aria-hidden="true">
      <i className="journey-vehicle__shadow" data-plane-shadow />
      <div className="journey-vehicle__body" data-plane-body><Plane sizes="(min-width: 1100px) 15vw, 30vw" /></div>
    </div>
  );
}

/** The small one that travels beside the cards on phones. */
export function LaneVehicle() {
  if (site.vehicle === "car") return <Image src="/portfolio/car-top.webp" alt="" width={224} height={320} sizes="40px" />;
  return <Plane sizes="64px" />;
}
