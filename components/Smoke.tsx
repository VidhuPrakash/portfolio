"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// The photo is redrawn by a shader that drags it through moving noise, so it comes apart like smoke.
const vertex = `void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const fragment = `
precision highp float;
uniform sampler2D uTex; uniform vec4 uRect; uniform vec2 uSize;
uniform vec3 uSmoke; uniform float uP, uTime, uRatio;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
  return v;
}
vec4 photo(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  vec4 c = texture2D(uTex, vec2(uv.x, 1.0 - uv.y));
  c.a *= (1.0 - smoothstep(0.72, 0.99, uv.y)) * smoothstep(0.0, 0.07, uv.x) * (1.0 - smoothstep(0.93, 1.0, uv.x));
  return c;
}
void main() {
  vec2 px = vec2(gl_FragCoord.x / uRatio, uSize.y - gl_FragCoord.y / uRatio);
  vec2 uv = (px - uRect.xy) / uRect.zw;
  float b = smoothstep(0.02, 0.85, uP);
  if (b < 0.003 || uv.x < -0.9 || uv.x > 1.9) discard;

  float t = uTime * 0.16;
  vec2 q = px / uRect.z * 3.0;
  vec2 w = vec2(fbm(q + vec2(0.0, t * 2.0)), fbm(q + vec2(5.2, 1.3) - vec2(t, 0.0)));
  vec2 f = vec2(fbm(q + 3.0 * w + vec2(1.7, 9.2) + vec2(0.0, t * 2.5)), fbm(q + 3.0 * w + vec2(8.3, 2.8) - t)) - 0.47;

  // Looking below the pixel makes the image rise.
  vec2 at = uv + f * b * 0.85 + vec2(0.0, b * b * 0.3);
  float r = b * 0.035;
  vec4 c = (photo(at) * 2.0 + photo(at + vec2(r, r)) + photo(at + vec2(-r, r)) + photo(at + vec2(r, -r)) + photo(at + vec2(-r, -r))) / 6.0;
  float wisp = fbm(q * 1.7 + f * 3.0 + vec2(0.0, t * 4.0));
  c.a *= mix(1.0, smoothstep(b * 0.55 - 0.1, b * 0.55 + 0.22, wisp), smoothstep(0.0, 0.25, b));

  // A thinner, wider veil that drifts further than the picture.
  float veil = photo(uv + f * b * 1.9 + vec2(0.0, b * 0.55)).a * smoothstep(0.28, 0.72, wisp) * smoothstep(0.0, 0.4, b) * 0.75;

  float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 ink = mix(g * vec3(1.06, 0.98, 0.9), uSmoke * (0.45 + 0.55 * max(g, wisp)), smoothstep(0.05, 0.6, b));
  float alpha = c.a + veil * (1.0 - c.a);
  vec3 col = mix(uSmoke * (0.5 + 0.5 * wisp), ink, c.a / max(alpha, 0.001));
  alpha *= smoothstep(0.0, 0.12, b) * (1.0 - smoothstep(0.7, 1.0, uP));
  gl_FragColor = vec4(col, alpha);
}`;

export default function Smoke({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.closest<HTMLElement>(".hero")!;
    const wrap = hero.closest<HTMLElement>(".hero-track")!;
    const person = hero.querySelector<HTMLElement>(".person")!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    } catch {
      return; // No WebGL: the photo stays as it is.
    }
    // Smoke is soft, so it is drawn below screen resolution to keep scrolling smooth.
    const ratio = Math.min(devicePixelRatio, innerWidth < 800 ? 0.7 : 0.9);
    renderer.setPixelRatio(ratio);
    const uniforms = {
      uTex: { value: null as THREE.Texture | null }, uRect: { value: new THREE.Vector4() },
      uSize: { value: new THREE.Vector2() },
      uSmoke: { value: new THREE.Vector3() }, uP: { value: 0 }, uTime: { value: 0 },
      uRatio: { value: ratio },
    };
    const scene = new THREE.Scene();
    const camera = new THREE.Camera();
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment, transparent: true, depthTest: false });
    let frame = 0, visible = true, dead = false, drawn = false;

    new THREE.TextureLoader().load(src, (texture) => {
      if (dead) return texture.dispose();
      uniforms.uTex.value = texture;
      const quad = new THREE.Mesh(geometry, material);
      quad.frustumCulled = false;
      scene.add(quad);
      hero.classList.add("live");
      frame = requestAnimationFrame(draw);
    });

    const resize = () => {
      renderer.setSize(hero.clientWidth, hero.clientHeight, false);
      uniforms.uSize.value.set(hero.clientWidth, hero.clientHeight);
    };
    const draw = (t: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible) return;
      const host = canvas.getBoundingClientRect();
      const r = person.getBoundingClientRect();
      uniforms.uRect.value.set(r.left - host.left, r.top - host.top, r.width, r.height);
      // The smoke waits for the third beat of the scroll.
      const p = Math.min(1, Math.max(0, ((Number(wrap.style.getPropertyValue("--p")) || 0) - 0.68) / 0.32));
      // At rest the photo does the work: clear once and skip the shader.
      if (p < 0.02) {
        if (drawn) renderer.clear();
        drawn = false;
        return;
      }
      drawn = true;
      uniforms.uP.value = p;
      uniforms.uTime.value = t / 1000;
      if (document.documentElement.dataset.theme === "light") uniforms.uSmoke.value.set(0.28, 0.25, 0.23);
      else uniforms.uSmoke.value.set(0.82, 0.78, 0.74);
      renderer.render(scene, camera);
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(hero);
    resize();
    addEventListener("resize", resize);
    return () => {
      dead = true;
      uniforms.uTex.value?.dispose();
      cancelAnimationFrame(frame);
      io.disconnect();
      removeEventListener("resize", resize);
      hero.classList.remove("live");
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [src]);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
