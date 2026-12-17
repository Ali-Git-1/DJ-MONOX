import { useRef, useState, useMemo } from "react";
import "./App.css";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, Text } from "@react-three/drei";
import {
  Group,
  Mesh,
  MeshStandardMaterial,
  CanvasTexture,
  SRGBColorSpace,
} from "three";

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

function createWoodTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;

  const ctx = canvas.getContext("2d")!;

  const gradient = ctx.createLinearGradient(0, 0, 1024, 512);
  gradient.addColorStop(0, "#8f2928");
  gradient.addColorStop(0.5, "#68201f");
  gradient.addColorStop(1, "#9d3831");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 512);

  for (let i = 0; i < 180; i++) {
    const y = Math.random() * 512;
    const wave = Math.random() * 12 + 2;

    ctx.beginPath();
    ctx.moveTo(0, y);

    ctx.bezierCurveTo(
      300,
      y + wave,
      700,
      y - wave,
      1024,
      y + Math.random() * 5,
    );

    ctx.strokeStyle =
      i % 3 === 0 ? "rgba(35, 8, 8, 0.22)" : "rgba(235, 135, 105, 0.12)";

    ctx.lineWidth = Math.random() * 2 + 0.4;
    ctx.stroke();
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;

  return texture;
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

  const woodTexture = useMemo(() => createWoodTexture(), []);

  const titleMaterial = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#F4D58A",
        metalness: 0.45,
        roughness: 0.28,
        emissive: "#A87928",
        emissiveIntensity: 0.3,
      }),
    [],
  );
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
          <cylinderGeometry args={[0.025, 0.025, 0.45, 32]} />
          <meshStandardMaterial
            color="#D9B66E"
            metalness={0.9}
            roughness={0.18}
          />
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
          <cylinderGeometry args={[0.025, 0.025, 0.45, 32]} />
          <meshStandardMaterial
            color="#D9B66E"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Red Wooden Brand Sign */}
      <mesh position={[0, 3.65, 2]}>
        <boxGeometry args={[4.2, 0.9, 0.35]} />
        <meshStandardMaterial
          map={woodTexture}
          color="#A16A65"
          roughness={0.88}
          metalness={0}
        />
      </mesh>

      {/* Luxury Gold Sign Frame */}
      <group position={[0, 3.65, 2.205]}>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[3.85, 0.018, 0.025]} />
          <meshStandardMaterial
            color="#d6b46a"
            metalness={0.85}
            roughness={0.24}
          />
        </mesh>

        <mesh position={[0, -0.34, 0]}>
          <boxGeometry args={[3.85, 0.018, 0.025]} />
          <meshStandardMaterial
            color="#d6b46a"
            metalness={0.85}
            roughness={0.24}
          />
        </mesh>

        {[-1.91, 1.91].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <boxGeometry args={[0.018, 0.68, 0.025]} />
            <meshStandardMaterial
              color="#d6b46a"
              metalness={0.85}
              roughness={0.24}
            />
          </mesh>
        ))}
      </group>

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

        <Text
          font="/fonts/CormorantGaramond-SemiBold.ttf"
          position={[0, -0.08, 0.065]}
          fontSize={0.62}
          letterSpacing={0.09}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.008}
          outlineColor="#704D20"
          material={titleMaterial}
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
