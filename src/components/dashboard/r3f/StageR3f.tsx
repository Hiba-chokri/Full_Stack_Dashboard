"use client";

import { Suspense, useCallback, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Grid, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useViewportControlsStore } from "@/stores/viewport-controls-store";

function Scene() {
  const setOrbitControls = useViewportControlsStore((s) => s.setOrbitControls);

  const bindControls = useCallback(
    (instance: OrbitControlsImpl | null) => {
      setOrbitControls(instance);
    },
    [setOrbitControls],
  );

  useEffect(() => {
    return () => {
      setOrbitControls(null);
    };
  }, [setOrbitControls]);

  return (
    <>
      <color attach="background" args={["#121212"]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 10, 5]} intensity={1.15} castShadow />
      <mesh
        castShadow
        receiveShadow
        position={[0, 0.45, 0]}
        rotation={[0.12, 0.38, 0]}
      >
        <boxGeometry args={[1.35, 1.35, 1.35]} />
        <meshStandardMaterial
          color="#3f6212"
          metalness={0.22}
          roughness={0.58}
        />
      </mesh>
      <Grid
        infiniteGrid
        fadeDistance={28}
        sectionSize={1}
        cellSize={1}
        sectionColor="#334155"
        cellColor="#1e293b"
        position={[0, 0, 0]}
      />
      <OrbitControls
        ref={bindControls}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={1.6}
        maxDistance={45}
        maxPolarAngle={Math.PI / 2 - 0.06}
      />
    </>
  );
}

export function StageR3f() {
  return (
    <Canvas
      shadows
      className="size-full touch-none"
      gl={{ antialias: true, alpha: false }}
      camera={{ position: [3.2, 2.1, 4.1], fov: 48, near: 0.1, far: 90 }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
