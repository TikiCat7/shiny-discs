import { Scroll, ScrollControls } from "@react-three/drei";
import ShinyDisc from "./shiny-disc";
import { useThree } from "@react-three/fiber";
import { useRef, useState } from "react";
import Minimap from "./mini-map";
import gsap from "gsap";

export function ScrollableDiscs() {
  const discPositions = [
    [0, 0, 0],
    [-1, 0, 0.1],
    [-0.5, 0, 0.05],
    [0.5, 0, -0.05],
    [1, 0, -0.1],
    [0, 0, 0],
    [-1, 0, 0.1],
    [-0.5, 0, 0.05],
    [0.5, 0, -0.05],
  ];

  const discTextures = [
    "./game-disc.png",
    "./sonic-transparent.png",
    "./kirby.jpg",
    "./game-disc.png",
    "./sonic-transparent.png",
    "./kirby.jpg",
    "./game-disc.png",
    "./sonic-transparent.png",
    "./kirby.jpg",
    "./game-disc.png",
  ];

  const metalnessTextures = [
    "game-disc-metal.png",
    "sonic-metalness.png",
    "game-disc-metal.png",
    "game-disc-metal.png",
    "sonic-metalness.png",
    "game-disc-metal.png",
    "game-disc-metal.png",
    "sonic-metalness.png",
    "game-disc-metal.png",
    "game-disc-metal.png",
  ];

  const discRefs = useRef([]);
  const { width } = useThree((state) => state.viewport);
  const w = 1;
  const gap = 0.5;
  const xw = w + gap;

  const { camera } = useThree();
  const [selectedDisc, setSelectedDisc] = useState();

  const handleClick = (index) => {
    if (selectedDisc === index) {
      // Return camera to original position
      gsap.to(camera, {
        zoom: 0.5,
        duration: 1,
        ease: "power2.inOut",
        onUpdate: () => camera.updateProjectionMatrix(),
      });
      setSelectedDisc(null);
    } else {
      // Move camera to focus on disc
      console.log("here");
      gsap.to(camera, {
        zoom: 0.8,
        duration: 1,
        ease: "power2.inOut",
        onUpdate: () => camera.updateProjectionMatrix(),
      });
      setSelectedDisc(index);
    }
  };

  return (
    <ScrollControls
      horizontal
      damping={0.08}
      pages={(width - xw + discPositions.length * xw) / width}
    >
      <Minimap />
      <Scroll>
        {discPositions.map((position, index) => (
          <ShinyDisc
            key={index}
            ref={(el) => (discRefs.current[index] = el)}
            position={[index * xw, 0, index * -0.05]}
            // scale={[1, 1, 1]}
            // rotation={[0, index * 1, 0]}
            textureUrl={discTextures[index]}
            metalnessMapUrl={metalnessTextures[index]}
            index={index}
            handleClick={() => handleClick(index)}
            isSelected={selectedDisc === index}
          />
        ))}
      </Scroll>
    </ScrollControls>
  );
}
