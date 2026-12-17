import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { OrbitControls } from "@react-three/drei";
import { Vector3 } from "three";
import { useEntranceStore } from "../../store/entranceStore";

export default function EntranceCamera() {
  const controls = useRef<OrbitControlsImpl>(null!);
  const { camera } = useThree();

  const hasEntered = useEntranceStore((state) => state.hasEntered);

  const initialPosition = new Vector3(0, 3.9, 13);
  const initialTarget = new Vector3(0, 1.8, 0);

  const insidePosition = new Vector3(0, 3.5, -1.5);
  const insideTarget = new Vector3(0, 1.8, -5);

  useFrame((_, delta) => {
    const destination = hasEntered ? insidePosition : initialPosition;
    const target = hasEntered ? insideTarget : initialTarget;

    camera.position.lerp(destination, 1 - Math.exp(-2 * delta));

    if (controls.current) {
      controls.current.target.lerp(target, 1 - Math.exp(-2 * delta));

      controls.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controls}
      enablePan={false}
      minDistance={8}
      maxDistance={20}
      maxPolarAngle={Math.PI / 2}
    />
  );
}
