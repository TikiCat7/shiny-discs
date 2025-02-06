"use client";

import { shaderMaterial, useTrailTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import { useSliderBlade, useTweakpane } from "react-tweakpane";
import * as THREE from "three";

import vertexShader from "./dot-vertex.glsl";
import fragmentShader from "@/app/components/dot-fragment.glsl";

// Custom shader material
const DotMaterial = shaderMaterial(
  {
    time: 0,
    resolution: new THREE.Vector2(),
    dotColor: new THREE.Color("#FFFFFF"),
    bgColor: new THREE.Color("#FF5001"),
    mouseTrail: null,
    render: 0,
    rotation: 0,
    gridSize: 50,
  },
  fragmentShader,
  vertexShader,
);

const Scene = () => {
  const size = useThree((s) => s.size);
  const viewport = useThree((s) => s.viewport);
  const pane = useTweakpane();
  const [rotation] = useSliderBlade(pane, {
    label: "Rotation",
    min: 0,
    max: Math.PI,
    value: 0,
  });
  const [gridSize] = useSliderBlade(pane, {
    label: "Cells",
    min: 10,
    max: 100,
    value: 50,
  });

  const [trail, onMove] = useTrailTexture({
    size: 512,
    radius: 0.1,
    maxAge: 400,
    interpolate: 1,
    ease: function easeInOutCirc(x) {
      return x < 0.5
        ? (1 - Math.sqrt(1 - Math.pow(2 * x, 2))) / 2
        : (Math.sqrt(1 - Math.pow(-2 * x + 2, 2)) + 1) / 2;
    },
  });

  const dotMaterial = useMemo(() => {
    return new DotMaterial();
  }, []);

  useFrame((state) => {
    dotMaterial.uniforms.time.value = state.clock.elapsedTime;
  });

  // @ts-expect-error it's ok
  const handlePointerMove = (e) => {
    // console.log("Pointer move:", e.uv?.x, e.uv?.y);
    onMove(e);
  };

  const scale = Math.max(viewport.width, viewport.height) / 2;

  return (
    <mesh scale={[scale, scale, 1]} onPointerMove={handlePointerMove}>
      <planeGeometry args={[2, 2]} />
      <primitive
        object={dotMaterial}
        resolution={[size.width * viewport.dpr, size.height * viewport.dpr]}
        rotation={rotation}
        gridSize={gridSize}
        mouseTrail={trail}
        render={0}
      />
    </mesh>
  );
};

export default function DotScene() {
  return (
    <div className="w-[500px] h-[500px] border border-white/30 items-center justify-center flex">
      <Canvas gl={{ antialias: true, powerPreference: "high-performance" }}>
        <Scene />
      </Canvas>
    </div>
  );
}
