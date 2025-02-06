"use client";

import { shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

import floorVertex from "./floor-vertex.glsl";
import floorFragment from "./floor-fragment.glsl";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

const AnimatedCheckerboardMaterial = shaderMaterial(
  {
    uResolution: new THREE.Vector2(
      window.innerWidth ?? 0,
      window.innerHeight ?? 0,
    ),
    uScale: new THREE.Vector2(40.0, 20.0),
    color1: new THREE.Color("grey"),
    color2: new THREE.Color("black"),
    uTime: 0,
  },
  floorVertex,
  floorFragment,
);

export default function Floor() {
  const dotMaterial = useMemo(() => {
    return new AnimatedCheckerboardMaterial();
  }, []);

  const timeRef = useRef(0);
  const materialRef = useRef();

  useFrame((_, delta) => {
    if (materialRef.current) {
      timeRef.current += delta * 2;
      // @ts-expect-error idk
      materialRef.current.uTime = timeRef.current;
    }
  });

  return (
    <mesh rotation={[4.725, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[10, 10, 10, 10]} />
      <primitive object={dotMaterial} uScale={[40, 20]} ref={materialRef} />
    </mesh>
  );
}
