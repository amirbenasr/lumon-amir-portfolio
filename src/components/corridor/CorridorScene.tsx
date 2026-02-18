"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Corridor() {
  const groupRef = useRef<THREE.Group>(null);

  // Corridor geometry
  const corridorLength = 40;
  const corridorWidth = 4;
  const corridorHeight = 3;

  const floorMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E8E8E2",
        roughness: 0.3,
        metalness: 0.1,
      }),
    []
  );

  const wallMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#F5F5F0",
        roughness: 0.5,
        metalness: 0.0,
      }),
    []
  );

  const ceilingMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FAFAF5",
        roughness: 0.6,
        metalness: 0.0,
      }),
    []
  );

  const trimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#4A7C59",
        roughness: 0.4,
        metalness: 0.2,
      }),
    []
  );

  // Fluorescent lights
  const lights = useMemo(() => {
    const arr = [];
    for (let i = 2; i < corridorLength; i += 5) {
      arr.push(i);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle camera drift
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.2) * 0.003;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, -corridorLength / 2]}
        material={floorMaterial}
      >
        <planeGeometry args={[corridorWidth, corridorLength]} />
      </mesh>

      {/* Ceiling */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, corridorHeight, -corridorLength / 2]}
        material={ceilingMaterial}
      >
        <planeGeometry args={[corridorWidth, corridorLength]} />
      </mesh>

      {/* Left wall */}
      <mesh
        rotation={[0, Math.PI / 2, 0]}
        position={[-corridorWidth / 2, corridorHeight / 2, -corridorLength / 2]}
        material={wallMaterial}
      >
        <planeGeometry args={[corridorLength, corridorHeight]} />
      </mesh>

      {/* Right wall */}
      <mesh
        rotation={[0, -Math.PI / 2, 0]}
        position={[corridorWidth / 2, corridorHeight / 2, -corridorLength / 2]}
        material={wallMaterial}
      >
        <planeGeometry args={[corridorLength, corridorHeight]} />
      </mesh>

      {/* Back wall */}
      <mesh
        position={[0, corridorHeight / 2, -corridorLength]}
        material={wallMaterial}
      >
        <planeGeometry args={[corridorWidth, corridorHeight]} />
      </mesh>

      {/* Green trim on left wall (baseboard) */}
      <mesh
        rotation={[0, Math.PI / 2, 0]}
        position={[-corridorWidth / 2 + 0.01, 0.15, -corridorLength / 2]}
        material={trimMaterial}
      >
        <planeGeometry args={[corridorLength, 0.3]} />
      </mesh>

      {/* Green trim on right wall (baseboard) */}
      <mesh
        rotation={[0, -Math.PI / 2, 0]}
        position={[corridorWidth / 2 - 0.01, 0.15, -corridorLength / 2]}
        material={trimMaterial}
      >
        <planeGeometry args={[corridorLength, 0.3]} />
      </mesh>

      {/* Fluorescent ceiling lights */}
      {lights.map((z, i) => (
        <group key={i} position={[0, corridorHeight - 0.05, -z]}>
          {/* Light fixture */}
          <mesh>
            <boxGeometry args={[1.2, 0.05, 0.3]} />
            <meshStandardMaterial
              color="#FFFFFF"
              emissive="#FFFFFF"
              emissiveIntensity={0.5}
            />
          </mesh>
          {/* Actual light */}
          <pointLight
            position={[0, -0.3, 0]}
            intensity={2}
            distance={8}
            color="#F0F0E8"
            decay={2}
          />
        </group>
      ))}

      {/* Ambient fill */}
      <ambientLight intensity={0.3} color="#F0F0E8" />
    </group>
  );
}

export default function CorridorScene() {
  return (
    <div className="w-full h-screen bg-lumon-white">
      <Canvas
        camera={{
          position: [0, 1.6, 1],
          fov: 60,
          near: 0.1,
          far: 100,
        }}
        gl={{ antialias: true }}
      >
        <fog attach="fog" args={["#F5F5F0", 5, 35]} />
        <Corridor />
      </Canvas>
    </div>
  );
}
