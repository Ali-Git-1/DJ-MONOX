import { useMemo } from "react";
import "./App.css";
import { Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { createWoodTexture } from "./materials/wood";
import BrandSign from "./components/entrance/BrandSign";
import EntranceDoors from "./components/entrance/EntranceDoors";

function Entrance() {
  const woodTexture = useMemo(() => createWoodTexture(), []);

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#242424" roughness={0.3} />
      </mesh>

      {/* Store walls */}
      <mesh position={[0, 2.5, -4]}>
        <boxGeometry args={[10, 5, 0.3]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

      <mesh position={[-5, 2.5, 0]}>
        <boxGeometry args={[0.3, 5, 8]} />
        <meshStandardMaterial color="#202020" />
      </mesh>

      <mesh position={[5, 2.5, 0]}>
        <boxGeometry args={[0.3, 5, 8]} />
        <meshStandardMaterial color="#202020" />
      </mesh>

      {/* Entrance frame */}
      <mesh position={[0, 3.1, 2]}>
        <boxGeometry args={[3.5, 0.3, 0.35]} />
        <meshStandardMaterial
          color="#C5A46D"
          metalness={0.92}
          roughness={0.2}
          envMapIntensity={1.8}
        />
      </mesh>

      <mesh position={[-1.75, 1.5, 2]}>
        <boxGeometry args={[0.3, 3.3, 0.35]} />
        <meshStandardMaterial
          color="#C5A46D"
          metalness={0.92}
          roughness={0.2}
          envMapIntensity={1.8}
        />
      </mesh>

      <mesh position={[1.75, 1.5, 2]}>
        <boxGeometry args={[0.3, 3.3, 0.35]} />
        <meshStandardMaterial
          color="#C5A46D"
          metalness={0.92}
          roughness={0.2}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* Premium Entrance Frame Details */}
      {[-1.58, 1.58].map((x) => (
        <mesh key={x} position={[x, 1.5, 2.19]}>
          <boxGeometry args={[0.025, 3.05, 0.035]} />
          <meshStandardMaterial
            color="#F1D9A5"
            metalness={0.95}
            roughness={0.16}
          />
        </mesh>
      ))}

      <mesh position={[0, 2.91, 2.19]}>
        <boxGeometry args={[3.15, 0.025, 0.035]} />
        <meshStandardMaterial
          color="#F1D9A5"
          metalness={0.95}
          roughness={0.16}
        />
      </mesh>

      <EntranceDoors />

      <BrandSign woodTexture={woodTexture} />

      {/* Architectural LED strips */}
      <mesh position={[0, 3.28, 2.08]}>
        <boxGeometry args={[3.2, 0.035, 0.04]} />
        <meshStandardMaterial
          color="#e8c98e"
          emissive="#e8c98e"
          emissiveIntensity={2.5}
        />
      </mesh>

      <mesh position={[-1.88, 1.5, 2.08]}>
        <boxGeometry args={[0.035, 2.8, 0.04]} />
        <meshStandardMaterial
          color="#e8c98e"
          emissive="#e8c98e"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh position={[1.88, 1.5, 2.08]}>
        <boxGeometry args={[0.035, 2.8, 0.04]} />
        <meshStandardMaterial
          color="#e8c98e"
          emissive="#e8c98e"
          emissiveIntensity={2}
        />
      </mesh>

      {/* Ceiling LED */}
      <mesh position={[0, 4.85, 0]}>
        <boxGeometry args={[8, 0.025, 5]} />
        <meshStandardMaterial
          color="#d5b77e"
          emissive="#d5b77e"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Entrance spotlights */}
      <spotLight
        position={[-2.5, 4.5, 3]}
        target-position={[0, 1, 2]}
        angle={0.6}
        intensity={25}
        color="#ffe0ad"
      />

      <spotLight
        position={[2.5, 4.5, 3]}
        target-position={[0, 1, 2]}
        angle={0.6}
        intensity={25}
        color="#ffe0ad"
      />

      {/* Interior lighting */}
      <pointLight position={[0, 4, -1]} intensity={35} color="#ffe1b0" />
      <pointLight position={[-3, 3, 0]} intensity={12} color="#8dbdff" />
      <pointLight position={[3, 3, 0]} intensity={12} color="#ffca91" />
    </group>
  );
}

function App() {
  return (
    <main className="app-shell">
      <Canvas
        camera={{
          position: [0, 3.2, 9],
          fov: 42,
        }}
      >
        <color attach="background" args={["#080808"]} />

        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 5]} intensity={2} />

        <Environment preset="city" />

        <Entrance />

        <OrbitControls
          target={[0, 1.8, 0]}
          enablePan={false}
          minDistance={6}
          maxDistance={12}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </main>
  );
}

export default App;
