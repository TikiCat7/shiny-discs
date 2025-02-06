import { useScroll, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import { useRef } from "react";
import { proxy, useSnapshot } from "valtio";
import * as THREE from "three";

const state = proxy({
  clicked: null,
  urls: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((u) => `/${u}.jpg`),
});

const discTextures = [
  "./game-disc.png",
  "./game-disc.png",
  "./kirby.jpg",
  "./sonic-transparent.png",
  "./sonic-transparent.png",
  "./game-disc.png",
  "./game-disc.png",
  "./kirby.jpg",
  "./sonic-transparent.png",
  "./sonic-transparent.png",
];

const metalnessTextures = [
  "game-disc-metal.png",
  "game-disc-metal.png",
  "game-disc-metal.png",
  "sonic-metalness.png",
  "sonic-metalness.png",
  "game-disc-metal.png",
  "game-disc-metal.png",
  "game-disc-metal.png",
  "sonic-metalness.png",
  "sonic-metalness.png",
];

export default function ScrollDisc() {
  const ref = useRef();
  const scroll = useScroll();
  const { urls } = useSnapshot(state);
  const { height } = useThree((state) => state.viewport);
  useFrame((state, delta) => {
    ref.current.children.forEach((child, index) => {
      // Give me a value between 0 and 1
      //   starting at the position of my item
      //   ranging across 4 / total length
      //   make it a sine, so the value goes from 0 to 1 to 0.
      const y = scroll.curve(index / urls.length - 0.1, 3 / urls.length);
      easing.damp(child.scale, "y", 0.15 + y / 6, 0.15, delta);
      easing.damp(child.scale, "x", 0.15 + y / 6, 0.15, delta);
    });
  });
  return (
    <group ref={ref}>
      {urls.map((_, i) => (
        <Item
          key={i}
          index={i}
          height={height}
          textureUrl={discTextures[i]}
          metalnesstexture={metalnessTextures[i]}
        />
      ))}
    </group>
  );
}

const Item = ({
  index,
  height,
  textureUrl,
  metalnesstexture,
}: {
  index: number;
  height: number;
  textureUrl: string;
  metalnesstexture: string;
}) => {
  const [texture, metalnessMap] = useTexture([textureUrl, metalnesstexture]);
  return (
    <mesh key={index} position={[index * 1.5, -height / 1.5, 0]}>
      <circleGeometry args={[2, 100]} />
      <meshPhysicalMaterial
        side={THREE.DoubleSide}
        envMapIntensity={1}
        transparent
        depthWrite={false}
        map={texture}
        metalnessMap={metalnessMap}
        metalness={0.9}
        roughness={0.0}
        clearcoat={1.0}
        clearcoatRoughness={2.0}
        iridescence={0.8}
        iridescenceIOR={1.3}
        iridescenceThicknessRange={[100, 400]}
      />
    </mesh>
  );
};
