"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function SignalCore() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.08, 0.04);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, state.pointer.x * -0.06, 0.04);
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.32, 3]} />
        <meshBasicMaterial color="#8055ff" wireframe transparent opacity={0.72} />
      </mesh>
      <mesh scale={0.96}>
        <icosahedronGeometry args={[1.28, 3]} />
        <meshStandardMaterial color="#2b1f4f" transparent opacity={0.42} roughness={0.28} metalness={0.42} />
      </mesh>
      {[0, 1].map((ring) => (
        <mesh key={ring} rotation={[Math.PI / 2 + ring * 0.62, ring * 0.5, ring * 0.35]}>
          <torusGeometry args={[1.9 + ring * 0.23, 0.014, 8, 120]} />
          <meshBasicMaterial color={ring ? "#4ceee8" : "#8055ff"} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export function SkillsScene() {
  const [active, setActive] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "160px" });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="skills-canvas-shell">
      <Canvas
        camera={{ position: [0, 0, 6.6], fov: 42 }}
        dpr={[1, 1.35]}
        frameloop={active ? "always" : "never"}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} color="#c2fffd" />
        <pointLight position={[-3, -2, 3]} intensity={1.6} color="#8055ff" />
        <SignalCore />
      </Canvas>
    </div>
  );
}
