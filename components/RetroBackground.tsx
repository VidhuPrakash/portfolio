"use client";

import { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

const RetroGrid = dynamic(() => import("./three/RetroGrid"), { ssr: false });

export default function RetroBackground() {
  const { resolvedTheme } = useTheme();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(resolvedTheme !== "light");
  }, [resolvedTheme]);

  return (
    <>
      {/* 3D wireframe grid — lowest z-layer */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <Suspense fallback={null}>
          <RetroGrid isDark={isDark} />
        </Suspense>
      </div>

      {/* Existing scanlines + grid pattern layered on top */}
      <div
        className="fixed inset-0 opacity-20 pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div className="absolute inset-0 bg-grid-pattern" />
      </div>

      <div
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div className="absolute inset-0 bg-scanlines" />
      </div>

      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ zIndex: 1 }}
      >
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={`absolute animate-float-${i % 3} bg-gradient-to-r from-vintage-accent/5 to-transparent`}
            style={{
              left: `${(i * 8.33) % 100}%`,
              top: `${(i * 7.69) % 100}%`,
              width: `${20 + (i % 3) * 10}px`,
              height: `${20 + (i % 3) * 10}px`,
              transform: `rotate(${i * 30}deg)`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${15 + (i % 4) * 3}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}

