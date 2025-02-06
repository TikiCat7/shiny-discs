"use client";

import { useTexture, shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

import vertexShader from "./disc-vertex.glsl";
import fragmentShader from "./disc-fragment.glsl";
import { extend } from "@react-three/fiber";
import { useRef } from "react";

export default function Disc() {
  const discTexture = useTexture("/game-disc.png");
  const meshRef = useRef();
  const materialRef = useRef();

  const DiscShader = shaderMaterial(
    {
      uTime: 0,
      uResolution: new THREE.Vector2(
        window.innerWidth ?? 0,
        window.innerHeight ?? 0,
      ),
      uTexture: discTexture,
    },
    vertexShader,
    fragmentShader,
  );

  extend({ DiscShader });

  return (
    <mesh ref={meshRef} position={[0, -0.2, 0]} rotation={[0, 0, 0]}>
      <circleGeometry args={[0.3, 100]} />
      <discShader
        ref={materialRef}
        utexture={discTexture}
        transparent
        side={THREE.doubleside}
        metalness={1.0}
      />
    </mesh>
  );
}
