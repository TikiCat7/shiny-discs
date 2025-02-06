"use client";

import { useScroll, useTexture } from "@react-three/drei";
import * as THREE from "three";
import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import gsap from "gsap";

const ShinyDisc = ({
  position,
  rotation,
  textureUrl,
  metalnessMapUrl,
  index,
  handleClick,
  isSelected,
}: {
  position: Array<number>;
  rotation: Array<number>;
  textureUrl: string;
  metalnessMapUrl: string;
  index: number;
  isSelected: boolean;
}) => {
  const [texture, metalnessMap] = useTexture([textureUrl, metalnessMapUrl]);

  const ref = useRef();
  const materialRef = useRef();
  const scroll = useScroll();

  useFrame((state, delta) => {
    if (!isSelected) {
      const visibleProgress = scroll.curve(
        index / 10 - 0.1, // Item's scroll position
        0.28, // Size of the "window"
      );

      const targetScale = THREE.MathUtils.lerp(
        0.7,
        1.0,
        Math.abs(visibleProgress),
      );

      const targetRotation = THREE.MathUtils.lerp(
        -0.8,
        0,
        Math.abs(visibleProgress),
      );

      const targetOpacity = THREE.MathUtils.lerp(
        0.0,
        1,
        Math.abs(visibleProgress),
      );

      // Smoothly apply scale
      easing.damp3(
        ref.current?.scale,
        [targetScale, targetScale, targetScale],
        0.15,
        delta,
      );

      easing.damp3(
        ref.current?.rotation,
        // [targetRotation * 1, 0, 0],
        [0, targetRotation, targetRotation],
        0.15,
        delta,
      );

      // easing.damp(materialRef.current, "opacity", targetOpacity, 0.15, delta);
    }
  });

  // useEffect(() => {
  //   if (isSelected && ref.current) {
  //     gsap.to(ref.current, {
  //       fov: 100,
  //       duration: 1,
  //       ease: "power2.inOut",
  //     });
  //   }
  // }, [isSelected, position]);

  return (
    <mesh
      position={position}
      rotation={rotation}
      ref={ref}
      castShadow
      onClick={(e) => {
        e.stopPropagation();
        handleClick?.();
      }}
    >
      <circleGeometry args={[1.0, 100]} />
      <meshPhysicalMaterial
        ref={materialRef}
        side={THREE.DoubleSide}
        envMapIntensity={1}
        transparent
        depthWrite={false}
        map={texture}
        metalnessMap={metalnessMap}
        metalness={0.9}
        roughness={0.0}
        clearcoat={1}
        clearcoatRoughness={1}
        iridescence={0.8}
        iridescenceIOR={1.3}
        iridescenceThicknessRange={[100, 400]}
      />
    </mesh>
  );
};

export default ShinyDisc;
