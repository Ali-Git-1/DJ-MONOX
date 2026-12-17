import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, Mesh, MeshStandardMaterial } from "three";

export default function SignLights() {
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
