import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { ELEVATION, VIEW_METRES, type CarPose } from "@/components/three/carGeometry";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const WHEEL_RADIUS = 0.384;

const PAINT: Record<string, THREE.MeshPhysicalMaterialParameters> = {
  paint: { color: "#3f12b4", metalness: 0.62, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.03 },
  trim: { color: "#0b0914", metalness: 0.5, roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.1 },
  glass: { color: "#05070d", metalness: 0, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.86 },
  rubber: { color: "#17171a", metalness: 0, roughness: 0.9 },
  metal: { color: "#c9ccd6", metalness: 0.95, roughness: 0.28 },
  seat: { color: "#3a2f55", metalness: 0, roughness: 0.75 },
  dark: { color: "#15141b", metalness: 0.2, roughness: 0.7 },
  headlight: { color: "#ffffff", emissive: "#fff6dc", emissiveIntensity: 1.7, roughness: 0.2 },
  brakelight: { color: "#7a0612", emissive: "#ff1c2e", emissiveIntensity: 0.35, roughness: 0.3 },
  signal: { color: "#e88a1a", emissive: "#e88a1a", emissiveIntensity: 0.25, roughness: 0.3 },
};

function softShadow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  const fade = context.createRadialGradient(64, 64, 14, 64, 64, 64);
  fade.addColorStop(0, "rgba(4,5,14,.92)");
  fade.addColorStop(0.62, "rgba(4,5,14,.66)");
  fade.addColorStop(1, "rgba(4,5,14,0)");
  context.fillStyle = fade;
  context.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export async function mountCar(canvas: HTMLCanvasElement, modelUrl: string, paint: string) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.03);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.5;
  const sun = new THREE.DirectionalLight("#fff4e2", 4.2);
  sun.position.set(-4, 6, -2.5);
  scene.add(sun);

  // A long lens keeps the car's proportions true at every angle.
  const camera = new THREE.PerspectiveCamera(12, 1, 1, 100);
  const distance = VIEW_METRES / 2 / Math.tan(THREE.MathUtils.degToRad(6));
  camera.position.set(0, Math.sin(ELEVATION) * distance, Math.cos(ELEVATION) * distance);
  camera.lookAt(0, 0, 0);

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  let model: THREE.Group;
  try {
    model = (await loader.loadAsync(modelUrl)).scene;
  } catch (error) {
    environment.dispose();
    pmrem.dispose();
    renderer.dispose();
    throw error;
  }

  const materials = new Map(Object.entries(PAINT).map(([name, settings]) => [name, new THREE.MeshPhysicalMaterial(settings)]));
  materials.get("paint")!.color.set(paint);
  model.traverse((node) => {
    if (node instanceof THREE.Mesh) node.material = materials.get((node.material as THREE.Material).name) ?? materials.get("dark")!;
  });

  // car (heading) > chassis (leans on its springs) and wheels (stay on the ground)
  const car = new THREE.Group();
  const chassis = new THREE.Group();
  const wheels: { steer: THREE.Group; spin: THREE.Group; front: boolean }[] = [];
  [...model.children].forEach((part) => {
    if (!part.name.startsWith("wheel")) { chassis.add(part); return; }
    const steer = new THREE.Group();
    const spin = new THREE.Group();
    steer.position.copy(part.position);
    part.position.set(0, 0, 0);
    spin.add(part);
    steer.add(spin);
    car.add(steer);
    wheels.push({ steer, spin, front: part.name.includes("Front") });
  });
  car.add(chassis);
  // Turn around the middle of the wheelbase, which is the point that sits on the road.
  const pivot = new THREE.Group();
  car.position.z = -0.09;
  pivot.add(car);

  const shadowMap = softShadow();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.3, 5.7),
    new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false, toneMapped: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  // Its own pivot: the shadow turns with the car but always falls away from the sun.
  const shade = new THREE.Group();
  shade.position.set(0.34, 0.01, 0.2);
  shade.add(shadow);
  scene.add(shade, pivot);

  const brakes = materials.get("brakelight")!;
  let width = 0;

  return {
    render(pose: CarPose) {
      const size = canvas.clientWidth;
      if (size && size !== width) {
        width = size;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(size, size, false);
      }
      // The tilted view squeezes the ground vertically, so undo that before taking the angle.
      pivot.rotation.y = Math.atan2(pose.dx, pose.dy / Math.sin(ELEVATION));
      shade.rotation.y = pivot.rotation.y;
      chassis.rotation.set(pose.pitch, 0, pose.roll);
      wheels.forEach(({ steer, spin, front }) => {
        if (front) steer.rotation.y = pose.steer;
        spin.rotation.x = pose.travel / WHEEL_RADIUS;
      });
      brakes.emissiveIntensity = 0.35 + pose.brake * 3.2;
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((node) => { if (node instanceof THREE.Mesh) node.geometry.dispose(); });
      materials.forEach((material) => material.dispose());
      (shadow.material as THREE.Material).dispose();
      shadowMap.dispose();
      room.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
