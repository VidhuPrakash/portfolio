"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

export default function AboutStars({ isDark }: { isDark: boolean }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  if (isMobile) return null;

  return (
    <Canvas
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      gl={{ alpha: true, antialias: false }}
      camera={{ position: [0, 0, 1] }}
    >
      <Stars
        radius={50}
        depth={20}
        count={isDark ? 700 : 200}
        factor={2}
        saturation={0}
        fade
        speed={0.3}
      />
    </Canvas>
  );
}
