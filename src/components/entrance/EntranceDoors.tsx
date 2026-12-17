import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";
import { useEntranceStore } from "../../store/entranceStore";

export default function EntranceDoors() {
  const [isOpen, setIsOpen] = useState(false);
  const enterStore = useEntranceStore((state) => state.enterStore);

  const leftDoor = useRef<Group>(null!);
  const rightDoor = useRef<Group>(null!);

  const toggleDoor = (e: any) => {
    e.stopPropagation();

    if (!isOpen) {
      enterStore();
    }

    setIsOpen((prev) => !prev);
  };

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
      {/* Left Glass Door */}
      <group ref={leftDoor} position={[-1.5, 0, 2]}>
        <mesh position={[0.75, 1.5, 0]} onClick={toggleDoor}>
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

        <mesh position={[0.75, 1.5, 0.04]} onClick={toggleDoor}>
          <boxGeometry args={[0.035, 3, 0.035]} />
          <meshStandardMaterial color="#b9b9b9" metalness={0.9} />
        </mesh>

        <mesh position={[1.35, 1.35, 0.12]} onClick={toggleDoor}>
          <cylinderGeometry args={[0.025, 0.025, 0.45, 32]} />
          <meshStandardMaterial
            color="#D9B66E"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Right Glass Door */}
      <group ref={rightDoor} position={[1.5, 0, 2]}>
        <mesh position={[-0.75, 1.5, 0]} onClick={toggleDoor}>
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

        <mesh position={[-0.75, 1.5, 0.04]} onClick={toggleDoor}>
          <boxGeometry args={[0.035, 3, 0.035]} />
          <meshStandardMaterial color="#b9b9b9" metalness={0.9} />
        </mesh>

        <mesh position={[-1.35, 1.35, 0.12]} onClick={toggleDoor}>
          <cylinderGeometry args={[0.025, 0.025, 0.45, 32]} />
          <meshStandardMaterial
            color="#D9B66E"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>
    </group>
  );
}
