import { useRef, useState } from "react";
import "./App.css";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, Text } from "@react-three/drei";
import { Group, Mesh, MeshStandardMaterial } from "three";

function SignLights() {
  const lights = useRef<Group>(null!);

  const bulbs = [
    ...Array.from({ length: 13 }, (_, i) => ({
      x: -1.9 + i * 0.316,
      y: 4.04,
    })),
    ...Array.from({ length: 13 }, (_, i) => ({
      x: -1.9 + i * 0.316,
      y: 3.22,
    })),
    ...Array.from({ length: 3 }, (_, i) => ({
      x: -2.02,
      y: 3.46 + i * 0.18,
    })),
    ...Array.from({ length: 3 }, (_, i) => ({
      x: 2.02,
      y: 3.46 + i * 0.18,
    })),
  ];

  const colors = [
    "#ff3030",
    "#268bff",
    "#35e65b",
    "#ffe12f",
    "#d94cff",
    "#00e5dc",
    "#ff8c28",
  ];

  useFrame(({ clock }) => {
    lights.current.children.forEach((child, index) => {
      const bulb = child as Mesh;
      const material = bulb.material as MeshStandardMaterial;

      const pulse = Math.sin(clock.elapsedTime * 5 + index * 1.8);

      material.emissiveIntensity = pulse > 0.1 ? 4 : 0.1;

      bulb.scale.setScalar(pulse > 0.1 ? 1.12 : 0.88);
    });
  });

  return (
    <group ref={lights}>
      {bulbs.map((bulb, i) => {
        const color = colors[i % colors.length];

        return (
          <mesh key={i} position={[bulb.x, bulb.y, 2.25]}>
            <sphereGeometry args={[0.06, 24, 24]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={3}
              roughness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Entrance() {
  const [isOpen, setIsOpen] = useState(false);

  const leftDoor = useRef<Group>(null!);
  const rightDoor = useRef<Group>(null!);

  useFrame(() => {
    const leftTarget = isOpen ? -3 : -1.5;
    const rightTarget = isOpen ? 3 : 1.5;

    leftDoor.current.position.x +=
      (leftTarget - leftDoor.current.position.x) * 0.08;

    rightDoor.current.position.x +=
      (rightTarget - rightDoor.current.position.x) * 0.08;
  });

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
          color="#a68b60"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      <mesh position={[-1.75, 1.5, 2]}>
        <boxGeometry args={[0.3, 3.3, 0.35]} />
        <meshStandardMaterial color="#a68b60" metalness={0.8} />
      </mesh>

      <mesh position={[1.75, 1.5, 2]}>
        <boxGeometry args={[0.3, 3.3, 0.35]} />
        <meshStandardMaterial color="#a68b60" metalness={0.8} />
      </mesh>

      {/* Glass doors */}
      <group ref={leftDoor} position={[-1.5, 0, 2]}>
        <mesh position={[0.75, 1.5, 0]}>
          <boxGeometry args={[1.5, 3, 0.045]} />
          <meshPhysicalMaterial
            color="#b9dce8"
            metalness={0}
            roughness={0.08}
            transmission={0.92}
            thickness={0.08}
            ior={1.45}
            transparent
            opacity={0.85}
            envMapIntensity={1.5}
          />
        </mesh>

        <mesh position={[0.75, 1.5, 0.04]}>
          <boxGeometry args={[0.035, 3, 0.035]} />
          <meshStandardMaterial color="#b9b9b9" metalness={0.9} />
        </mesh>

        <mesh position={[1.35, 1.35, 0.12]} onClick={() => setIsOpen(!isOpen)}>
          <boxGeometry args={[0.06, 0.45, 0.08]} />
          <meshStandardMaterial color="#d5bd8a" metalness={0.8} />
        </mesh>
      </group>

      <group ref={rightDoor} position={[1.5, 0, 2]}>
        <mesh position={[-0.75, 1.5, 0]}>
          <boxGeometry args={[1.5, 3, 0.045]} />
          <meshPhysicalMaterial
            color="#b9dce8"
            metalness={0}
            roughness={0.08}
            transmission={0.92}
            thickness={0.08}
            ior={1.45}
            transparent
            opacity={0.85}
            envMapIntensity={1.5}
          />
        </mesh>

        <mesh position={[-0.75, 1.5, 0.04]}>
          <boxGeometry args={[0.035, 3, 0.035]} />
          <meshStandardMaterial color="#b9b9b9" metalness={0.9} />
        </mesh>

        <mesh position={[-1.35, 1.35, 0.12]} onClick={() => setIsOpen(!isOpen)}>
          <boxGeometry args={[0.06, 0.45, 0.08]} />
          <meshStandardMaterial color="#d5bd8a" metalness={0.8} />
        </mesh>
      </group>

      {/* Red Wooden Brand Sign */}
      <mesh position={[0, 3.65, 2]}>
        <boxGeometry args={[4.2, 0.9, 0.35]} />
        <meshStandardMaterial color="#702020" roughness={0.9} metalness={0} />
      </mesh>

      {/* Individual wooden planks */}
      {[-0.27, 0, 0.27].map((y, i) => (
        <mesh key={i} position={[0, 3.65 + y, 2.19]}>
          <boxGeometry args={[3.95, 0.25, 0.025]} />
          <meshStandardMaterial
            color={["#8b2929", "#762020", "#922f2f"][i]}
            roughness={0.92}
          />
        </mesh>
      ))}

      {/* Natural wood grain */}
      {Array.from({ length: 18 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            -1.75 + (i % 9) * 0.43,
            3.48 + Math.floor(i / 9) * 0.35,
            2.22,
          ]}
        >
          <boxGeometry args={[0.25 + (i % 3) * 0.12, 0.008, 0.008]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#bd6560" : "#4b1717"}
            roughness={1}
          />
        </mesh>
      ))}

      {/* Wooden horizontal details */}
      {[-0.32, 0.32].map((y) => (
        <mesh key={y} position={[0, 3.65 + y, 2.19]}>
          <boxGeometry args={[3.9, 0.018, 0.025]} />
          <meshStandardMaterial color="#a87543" roughness={0.8} />
        </mesh>
      ))}

      {/* Luxury Brand Typography */}
      <group position={[0, 3.65, 2.24]}>
        {/* Small DJ label */}
        <Text
          position={[0, 0.23, 0.04]}
          fontSize={0.19}
          letterSpacing={0.42}
          color="#D8B77E"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.008}
          outlineColor="#4A2418"
        >
          D J
        </Text>

        {/* Main MONOX title */}
        <Text
          font="/fonts/CormorantGaramond-SemiBold.ttf"
          position={[0, -0.08, 0.05]}
          fontSize={0.62}
          letterSpacing={0.09}
          color="#F1DDB8"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.008}
          outlineColor="#54251E"
        >
          MONOX
        </Text>

        {/* Brand slogan */}
        <Text
          position={[0, -0.41, 0.05]}
          fontSize={0.075}
          letterSpacing={0.16}
          color="#D8B77E"
          anchorX="center"
          anchorY="middle"
        >
          MORE THAN A STORE
        </Text>
      </group>

      <SignLights />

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
