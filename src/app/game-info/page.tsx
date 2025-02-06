"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  useTexture,
  Text,
  useVideoTexture,
  Float,
} from "@react-three/drei";
import * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { easing } from "maath";

export default function Home() {
  return (
    <main className="flex h-screen w-screen items-center justify-center">
      <Canvas dpr={[1, 1.5]} shadows camera={{ position: [0, 0, 1], fov: 70 }}>
        <Environment
          preset="city"
          background
          backgroundBlurriness={1.0}
          backgroundRotation={[0, 1, 1]}
        />
        <Light />
        <Disc />
        {/* <OrbitControls /> */}
      </Canvas>
    </main>
  );
}

const Light = () => {
  const directionalLightRef = useRef(null);

  return (
    <>
      <ambientLight intensity={2} />
      <directionalLight
        position={[0, 0.5, 3]}
        intensity={3}
        castShadow
        ref={directionalLightRef}
      />
    </>
  );
};

const Disc = () => {
  const [texture, metalness] = useTexture([
    "game-disc.png",
    "game-disc-metal.png",
  ]);

  const q = new THREE.Quaternion();
  const p = new THREE.Vector3(0, 0, 4.5);
  const originalRotation = new THREE.Quaternion();

  const ref = useRef();
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (clicked) {
      ref.current.parent.updateWorldMatrix(true, true);
      ref.current.parent.localToWorld(p.set(0.5, 0, 1.8));
      ref.current.parent.getWorldQuaternion(q);
    } else {
      p.set(0, 0, 5.5);
      q.identity();
    }
  }, [clicked, ref]);

  const onClick = () => {
    setClicked(!clicked);
  };

  useFrame((state, dt) => {
    easing.damp3(state.camera.position, p, 0.4, dt);
    easing.dampQ(state.camera.quaternion, q, 0.4, dt);

    if (clicked && ref.current) {
      ref.current.rotation.y += Math.sin(dt) / 2;
    } else {
      // easing.damp(ref.current.rotation, "y", 0, 0.4, dt);
      easing.dampQ(ref.current.quaternion, originalRotation, 0.4, dt);
    }
  });

  return (
    <>
      <mesh position={[0, 0, 0]} onClick={onClick} ref={ref}>
        <circleGeometry args={[0.3, 100]} />
        <meshPhysicalMaterial
          side={THREE.DoubleSide}
          envMapIntensity={0.5}
          transparent
          map={texture}
          metalnessMap={metalness}
          metalness={0.9}
          roughness={0.0}
        />
      </mesh>
      <GameBox clicked={clicked} />
      <VideoBackground clicked={clicked} />
      <GameInfoText clicked={clicked} />
    </>
  );
};

const VideoBackground = ({ clicked }: { clicked: boolean }) => {
  const texture = useVideoTexture("./melee-trailer.mp4");
  const materialRef = useRef();
  const initialRender = useRef(true);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.opacity = clicked ? 1 : 0;
      materialRef.current.transparent = true;
      initialRender.current = false;
    }
  }, []);

  useFrame((_, dt) => {
    if (materialRef.current) {
      easing.damp(materialRef.current, "opacity", clicked ? 1 : 0, 0.3, dt);
    }
  });
  return (
    <mesh position={[0, 0, -0.5]}>
      <planeGeometry args={[1.77, 1]} />
      <meshBasicMaterial
        ref={materialRef}
        map={texture}
        toneMapped={false}
        transparent
      />
    </mesh>
  );
};

const GameBox = ({ clicked }: { clicked: boolean }) => {
  const texture = useTexture("./melee-box.jpg");
  const ref = useRef();
  const materialRef = useRef();
  const initialRender = useRef(true);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.opacity = clicked ? 1 : 0;
      materialRef.current.transparent = true;
      initialRender.current = false;
    }
  }, []);

  useFrame((_, dt) => {
    if (materialRef.current) {
      easing.damp(materialRef.current, "opacity", clicked ? 1 : 0, 0.3, dt);
    }
  });

  useEffect(() => {
    if (ref.current) {
      const geometry = ref.current.geometry;
      const uvs = geometry.attributes.uv;

      // Create a new UV array
      const newUvs = new Float32Array([
        // Left face (0)
        0.48, 1.0, 0.52, 1.0, 0.48, 0.0, 0.52, 0.0,

        // Front face (1)
        0.48, 1.0, 0.52, 1.0, 0.48, 0.0, 0.52, 0.0,

        // Right face (2)
        0.48, 1.0, 0.52, 1.0, 0.48, 0.0, 0.52, 0.0,

        // Back face (3)
        0, 1.0, 0.48, 1.0, 0.0, 0.0, 0.48, 0.0,

        // Top face (4)
        0.52, 1.0, 1.0, 1.0, 0.52, 0.0, 1.0, 0.0,

        // Bottom face (5)
        0, 1.0, 0.48, 1.0, 0.0, 0.0, 0.48, 0.0,
      ]);

      // Replace the entire UV array
      uvs.array.set(newUvs);
      uvs.needsUpdate = true;
    }
  }, []);

  return (
    <Float>
      <mesh position={[1, 0, 0]} ref={ref} rotation={[0, -Math.PI / 4, 0]}>
        <boxGeometry args={[0.6, 0.8, 0.05]} />
        <meshPhysicalMaterial map={texture} ref={materialRef} transparent />
      </mesh>
    </Float>
  );
};

const GameInfoText = ({ clicked }: { clicked: boolean }) => {
  const materialRef = useRef();
  const initialRender = useRef(true);

  useFrame((_, dt) => {
    if (materialRef.current) {
      easing.damp(materialRef.current, "opacity", clicked ? 1 : 0, 0.3, dt);
    }
  });

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.opacity = clicked ? 1 : 0;
      materialRef.current.transparent = true;
      initialRender.current = false;
    }
  }, []);

  return (
    <Text
      maxWidth={2}
      anchorX="center"
      anchorY="top"
      position={[0, -0.5, 0]}
      fontSize={0.085}
      color="black"
    >
      Super Smash Bros. Melee
      <meshStandardMaterial attach="material" ref={materialRef} />
    </Text>
  );
};
