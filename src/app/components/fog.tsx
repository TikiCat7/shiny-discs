"use cient";

import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";
import vertexShader from "./fog-vertex.glsl";
import fragmentShader from "./fog-fragment.glsl";
import { useRef } from "react";

const FogMaterial = shaderMaterial(
  {
    uCenter: new THREE.Vector2(0.5, 0.5),
    uRadius: 0.0165,
    uFogSize: 0.0025,
  },
  vertexShader,
  fragmentShader,
);

export default function Fog() {
  const materialRef = useRef(
    new FogMaterial({
      transparent: true,
      depthWrite: false,
    }),
  );

  return (
    <mesh rotation={[4.725, 0, 0]} position={[0, -0.49, 0]}>
      <planeGeometry args={[50, 50, 50, 50]} />
      <primitive object={materialRef.current} />
    </mesh>
  );
}
