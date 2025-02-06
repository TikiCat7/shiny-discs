"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { ScrollableDiscs } from "./components/scrollable-discs";
import Disc from "./components/disc";

export default function Home() {
  return (
    <main className="flex h-screen w-screen items-center justify-center">
      <Canvas
        dpr={[1, 1.5]}
        shadows
        camera={{
          near: 0.1,
          far: 1000,
          zoom: 0.5,
          fov: 30,
        }}
      >
        <Environment
          preset="sunset"
          background
          backgroundBlurriness={1.0}
          backgroundRotation={[0, 1, 1]}
        />
        <ambientLight intensity={1} />
        <directionalLight position={[0, 1, 3]} intensity={3} castShadow />
        <ScrollableDiscs />
        {/* <Disc /> */}
        {/* <OrbitControls */}
        {/*   // autoRotate */}
        {/*   autoRotateSpeed={1} */}
        {/*   enablePan={true} */}
        {/*   enableZoom={true} */}
        {/*   minPolarAngle={Math.PI / 2.1} */}
        {/*   maxPolarAngle={Math.PI / 2.1} */}
        {/* /> */}
      </Canvas>
    </main>
  );
}
