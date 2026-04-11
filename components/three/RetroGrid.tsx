"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GridPlane({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = -0.45 + mouse.current.y * 0.04;
    meshRef.current.rotation.z = mouse.current.x * 0.025;
    meshRef.current.position.y =
      -2.5 + Math.sin(clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[30, 30, 24, 24]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={0.1} />
    </mesh>
  );
}

export default function RetroGrid({ isDark }: { isDark: boolean }) {
  const color = isDark ? "#ff4757" : "#dc3545";

  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 60 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      gl={{ alpha: true, antialias: false }}
    >
      <GridPlane color={color} />
    </Canvas>
  );
}
