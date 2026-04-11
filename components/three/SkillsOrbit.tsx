"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface SkillBadgeProps {
  name: string;
  position: [number, number, number];
  accentColor: string;
  isDark: boolean;
}

function SkillBadge({ name, position, accentColor, isDark }: SkillBadgeProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  const targetScale = useRef(1);
  const dotColor = accentColor;

  useFrame(() => {
    if (!meshRef.current) return;
    targetScale.current = hovered ? 1.5 : 1;
    const s = meshRef.current.scale.x;
    const newS = s + (targetScale.current - s) * 0.1;
    meshRef.current.scale.setScalar(newS);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[0.12, 16, 16]} />
      <meshStandardMaterial
        color={hovered ? dotColor : isDark ? "#444" : "#bbb"}
        emissive={hovered ? dotColor : "#000000"}
        emissiveIntensity={hovered ? 0.5 : 0}
      />
      <Html
        center
        distanceFactor={12}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        <div
          style={{
            background: hovered
              ? accentColor
              : isDark
                ? "rgba(17,17,17,0.88)"
                : "rgba(255,255,255,0.88)",
            color: hovered ? "#fff" : isDark ? "#e8e8e8" : "#1a1a1a",
            border: `1px solid ${hovered ? "transparent" : isDark ? "#333" : "#dee2e6"}`,
            padding: "2px 9px",
            fontSize: "11px",
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            borderRadius: "2px",
            boxShadow: hovered ? `0 0 14px ${accentColor}90` : "none",
            transition: "all 0.2s ease",
            transform: "translateZ(0)",
          }}
        >
          {name}
        </div>
      </Html>
    </mesh>
  );
}

function OrbitScene({
  skills,
  accentColor,
  isDark,
}: {
  skills: string[];
  accentColor: string;
  isDark: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += 0.003;
    groupRef.current.rotation.x =
      Math.sin(clock.elapsedTime * 0.4) * 0.08;
  });

  const positions = useMemo<[number, number, number][]>(() => {
    return skills.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      const r = 3.4;
      return [
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ];
    });
  }, [skills.length]);

  return (
    <group ref={groupRef}>
      <ambientLight intensity={isDark ? 0.4 : 0.9} />
      <pointLight
        position={[5, 5, 5]}
        intensity={isDark ? 1.2 : 0.7}
        color={accentColor}
      />
      <pointLight position={[-5, -5, -5]} intensity={0.3} />
      {skills.map((skill, i) => (
        <SkillBadge
          key={`${skill}-${i}`}
          name={skill}
          position={positions[i]}
          accentColor={accentColor}
          isDark={isDark}
        />
      ))}
    </group>
  );
}

export default function SkillsOrbit({
  skills,
  isDark,
}: {
  skills: string[];
  isDark: boolean;
}) {
  const accentColor = isDark ? "#ff4757" : "#dc3545";

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <OrbitScene skills={skills} accentColor={accentColor} isDark={isDark} />
    </Canvas>
  );
}
