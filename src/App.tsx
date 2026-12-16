import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";

function App() {
  return (
    <main className="app-shell">
      <Canvas camera={{ position: [0, 3, 9], fov: 50 }}>
        <color attach="background" args={["#111111"]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={2} />

        <Environment preset="city" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#252525" roughness={0.7} />
        </mesh>

        <OrbitControls />
      </Canvas>
    </main>
  );
}

export default App;
