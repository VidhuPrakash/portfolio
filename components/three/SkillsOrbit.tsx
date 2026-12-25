"use client";

import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import { lines, logos, shapes } from "./skillIcons";

// Points spread evenly over a sphere.
function spot(i: number, n: number, r = 2.3): [number, number, number] {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return [r * Math.cos(theta) * Math.sin(phi), r * Math.cos(phi), r * Math.sin(theta) * Math.sin(phi)];
}

/** A logo alone where it is unmistakable; otherwise an icon with a short caption. */
function Orb({ skill }: { skill: string }) {
  const [key, caption] = logos[skill] ?? [];
  const shape = key ? shapes[key] : undefined;
  const Line = lines[skill];
  const text = shape ? caption : skill;
  return (
    <span className={text ? "orb" : "orb orb-logo"} data-name={skill}>
      {shape ? (
        <svg viewBox={`0 0 ${shape.box} ${shape.box}`} fill="currentColor" fillRule={shape.evenOdd ? "evenodd" : undefined}>
          {shape.d.map((d) => <path key={d} d={d} />)}
        </svg>
      ) : Line ? <Line /> : null}
      {text}
    </span>
  );
}

export default function SkillsOrbit({ skills, running, spin }: { skills: string[]; running: boolean; spin: boolean }) {
  // The camera steps back on phones, so tiles at the rim stay inside the box. Client only (ssr: false).
  return (
    <Canvas camera={{ position: [0, 0, innerWidth < 480 ? 8.2 : 7], fov: 50 }} frameloop={running ? "always" : "never"} style={{ touchAction: "pan-y" }}>
      <mesh>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#ff6a13" wireframe />
      </mesh>
      {skills.map((skill, i) => (
        <Html key={skill} position={spot(i, skills.length)} center distanceFactor={7} zIndexRange={[5, 0]}>
          <Orb skill={skill} />
        </Html>
      ))}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={spin} autoRotateSpeed={1.2} />
    </Canvas>
  );
}
