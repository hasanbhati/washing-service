"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { SYMBOL_D } from "@/components/Logo";

const INK = "#121212";
const ULTRA = "#1f3bd1";
const MUSTARD = "#f2b30a";
const PAPER = "#fafaf7";
const GRIME = "#6e6a4e";

/** Shared, mutable inputs written by DOM listeners and read every frame (no React re-renders). */
type Inputs = { px: number; py: number; scroll: number; start: number };

function grimeTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = GRIME;
  g.fillRect(0, 0, 256, 256);
  // halftone speckle, like a coarse screen print
  for (let y = 0; y < 256; y += 9) {
    for (let x = 0; x < 256; x += 9) {
      const r = 0.6 + ((x * 7 + y * 13) % 11) / 7;
      g.fillStyle = (x + y) % 18 === 0 ? "#5a5740" : "#7d795c";
      g.beginPath();
      g.arc(x + (y % 18 ? 4.5 : 0), y, r, 0, Math.PI * 2);
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 2.4);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function useSymbolGeometry() {
  return useMemo(() => {
    const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${SYMBOL_D}"/></svg>`);
    const shapes = data.paths.flatMap((p) => p.toShapes());
    const geo = new THREE.ExtrudeGeometry(shapes, { depth: 14, bevelEnabled: true, bevelThickness: 2, bevelSize: 1.5, bevelSegments: 2, curveSegments: 24 });
    geo.center();
    geo.scale(0.008, -0.008, 0.008); // SVG y points down
    return geo;
  }, []);
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

function Poster({ inputs }: { inputs: React.RefObject<Inputs> }) {
  const group = useRef<THREE.Group>(null);
  const band = useRef<THREE.Mesh>(null);
  const mark = useRef<THREE.Mesh>(null);
  const sun = useRef<THREE.Mesh>(null);
  const symbol = useSymbolGeometry();
  const grime = useMemo(() => grimeTexture(), []);
  const roof = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.2, 0);
    s.lineTo(0, 1.2);
    s.lineTo(1.2, 0);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false });
  }, []);
  const { viewport } = useThree();
  const narrow = viewport.aspect < 0.9;

  useFrame((state, dt) => {
    const i = inputs.current!;
    const intro = ease((state.clock.elapsedTime - i.start) / 1.6); // the first pass plays once on load
    const pass = Math.max(intro * 0.55, Math.min(0.55 + i.scroll * 0.9, 1));
    if (band.current) {
      band.current.scale.x = Math.max(pass, 0.001);
      band.current.position.x = -2.35 + 2.35 * pass;
    }
    if (mark.current) {
      mark.current.position.x = THREE.MathUtils.damp(mark.current.position.x, -1.6 + 3.2 * pass, 6, dt);
      mark.current.rotation.z = THREE.MathUtils.damp(mark.current.rotation.z, -0.1 + i.px * 0.12, 4, dt);
      mark.current.position.y = -0.15 + Math.sin(state.clock.elapsedTime * 0.9) * 0.05;
    }
    if (sun.current) sun.current.position.y = 1.5 + i.scroll * 0.6;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, i.px * 0.22, 3.5, dt);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -i.py * 0.14, 3.5, dt);
    }
  });

  return (
    <group ref={group} scale={narrow ? 0.78 : 1} position={[narrow ? 0 : 0.2, narrow ? 0.15 : 0, 0]}>
      {/* sun disc: back layer */}
      {/* sun disc laid over the wall's corner as a translucent second ink pass */}
      <mesh ref={sun} position={[-2.05, 1.5, -0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.32, 1.32, 0.02, 64]} />
        <meshStandardMaterial color={MUSTARD} roughness={0.9} transparent opacity={0.82} />
      </mesh>
      {/* grime wall */}
      <mesh position={[0, -0.2, -0.5]} rotation={[0, 0, -0.05]} receiveShadow castShadow>
        <boxGeometry args={[4.7, 3.6, 0.04]} />
        <meshStandardMaterial map={grime} roughness={1} />
      </mesh>
      {/* the clean pass: grows left to right */}
      <mesh ref={band} position={[-2.35, -0.25, -0.46]} rotation={[0, 0, -0.05]} receiveShadow>
        <boxGeometry args={[4.72, 1.22, 0.04]} />
        <meshStandardMaterial color={PAPER} roughness={0.85} />
      </mesh>
      {/* roof gable */}
      <mesh geometry={roof} position={[1.05, 1.58, -0.3]} castShadow>
        <meshStandardMaterial color={INK} roughness={0.9} />
      </mesh>
      {/* the w: a paper cut-out riding the pass */}
      <mesh ref={mark} geometry={symbol} position={[-2.2, -0.15, 0.35]} castShadow>
        <meshStandardMaterial color={ULTRA} roughness={0.55} />
      </mesh>
    </group>
  );
}

export default function HeroScene({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inputs = useRef<Inputs>({ px: 0, py: 0, scroll: 0, start: 0 });
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      inputs.current.px = (e.clientX / window.innerWidth) * 2 - 1;
      inputs.current.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      inputs.current.scroll = Math.min(Math.max(-r.top / (r.height || 1), 0), 1);
    };
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={wrap} style={{ position: "absolute", inset: 0 }}>
      <Canvas
        shadows="percentage"
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 7.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        frameloop={onScreen ? "always" : "never"}
        onCreated={({ gl, clock }) => {
          gl.setClearColor(0x000000, 0);
          inputs.current.start = clock.elapsedTime;
          requestAnimationFrame(() => onReady?.());
        }}
        aria-hidden
      >
        <ambientLight intensity={1.5} />
        <directionalLight
          position={[-3, 4, 6]}
          intensity={2.4}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-radius={8}
          shadow-camera-left={-4}
          shadow-camera-right={4}
          shadow-camera-top={4}
          shadow-camera-bottom={-4}
        />
        <Poster inputs={inputs} />
      </Canvas>
    </div>
  );
}
