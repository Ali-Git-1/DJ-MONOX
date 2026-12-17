import { useMemo } from "react";
import { Text } from "@react-three/drei";
import { MeshStandardMaterial, type CanvasTexture } from "three";
import SignLights from "./SignLights";

interface BrandSignProps {
  woodTexture: CanvasTexture;
}

export default function BrandSign({ woodTexture }: BrandSignProps) {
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
          font={`${import.meta.env.BASE_URL}fonts/CormorantGaramond-SemiBold.ttf`}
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
    </group>
  );
}
