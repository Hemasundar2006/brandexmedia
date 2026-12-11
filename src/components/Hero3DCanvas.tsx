"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

const COLS = 58;
const ROWS = 34;

function WaveParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, basePositions } = useMemo(() => {
    const count = COLS * ROWS;
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    let i = 0;

    for (let ix = 0; ix < COLS; ix++) {
      for (let iz = 0; iz < ROWS; iz++) {
        const x = (ix - COLS / 2) * 0.38;
        const z = (iz - ROWS / 2) * 0.38;
        const y = 0;
        pos[i] = x;
        pos[i + 1] = y;
        pos[i + 2] = z;
        base[i] = x;
        base[i + 1] = y;
        base[i + 2] = z;
        i += 3;
      }
    }
    return { positions: pos, basePositions: base };
  }, []);

  useFrame((state) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const t = state.clock.getElapsedTime();
    const scrollProgress =
      typeof window !== "undefined"
        ? Math.min(window.scrollY / 650, 1)
        : 0;

    const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePositions[i];
      const bz = basePositions[i + 2];
      arr[i + 1] =
        Math.sin(bx * 0.65 + t * 1.1) * 0.28 +
        Math.cos(bz * 0.75 + t * 0.85) * 0.22;
    }
    posAttr.needsUpdate = true;

    pts.rotation.y = THREE.MathUtils.lerp(
      pts.rotation.y,
      state.pointer.x * 0.18 + scrollProgress * 0.35,
      0.04
    );
    pts.rotation.x = THREE.MathUtils.lerp(
      pts.rotation.x,
      0.88 - state.pointer.y * 0.12 + scrollProgress * 0.15,
      0.04
    );
  });

  return (
    <points ref={pointsRef} position={[0, 0.1, -1.6]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#C4E86D"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

export function Hero3DCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.1, 5.8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <WaveParticleField />
        <Sparkles
          count={64}
          scale={[12, 7, 4]}
          size={1.8}
          speed={0.3}
          opacity={0.45}
          color="#C4E86D"
        />
      </Canvas>
    </div>
  );
}
