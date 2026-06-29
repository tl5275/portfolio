import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

// Subcomponent: The 3D Silicon Chip
function SiliconChip() {
  const chipGroup = useRef();
  const [hovered, setHovered] = useState(false);

  // Rotation and floating animation
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (chipGroup.current) {
      // Slow rotation
      chipGroup.current.rotation.y = t * 0.15;
      chipGroup.current.rotation.x = Math.sin(t * 0.1) * 0.1;
      // Gentle float
      chipGroup.current.position.y = Math.sin(t * 0.8) * 0.15;
    }
  });

  // Create a grid of copper pins along the chip borders
  const pins = [];
  const pinSize = [0.08, 0.04, 0.2];
  
  // Helper to push pins
  const addPinsLine = (startX, startZ, endX, endZ, rotationY) => {
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const alpha = i / steps;
      const x = startX + (endX - startX) * alpha;
      const z = startZ + (endZ - startZ) * alpha;
      pins.push(
        <mesh key={`pin-${startX}-${startZ}-${i}`} position={[x, 0, z]} rotation={[0, rotationY, 0]}>
          <boxGeometry args={pinSize} />
          <meshStandardMaterial 
            color="#d4af37" 
            metalness={0.9} 
            roughness={0.15} 
            emissive="#d4af37" 
            emissiveIntensity={0.1}
          />
        </mesh>
      );
    }
  };

  // Add pins along the 4 edges of the chip substrate
  addPinsLine(-1.8, -1.8, 1.8, -1.8, 0); // Top
  addPinsLine(-1.8, 1.8, 1.8, 1.8, 0);   // Bottom
  addPinsLine(-1.8, -1.8, -1.8, 1.8, Math.PI / 2); // Left
  addPinsLine(1.8, -1.8, 1.8, 1.8, Math.PI / 2);   // Right

  return (
    <group 
      ref={chipGroup} 
      scale={hovered ? [1.15, 1.15, 1.15] : [1, 1, 1]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* 1. Main Substrate (Greenish Black Silicon Board) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.6, 0.12, 3.6]} />
        <meshStandardMaterial 
          color="#0d0d16" 
          metalness={0.7} 
          roughness={0.4} 
        />
      </mesh>

      {/* 2. Silicon Die (The Center Core Processor) */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.8, 0.06, 1.8]} />
        <meshStandardMaterial 
          color="#1e1b4b" 
          metalness={0.95} 
          roughness={0.1} 
          emissive="#4338ca"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* 3. Metallic Heatspreader Border */}
      <mesh position={[0, 0.07, 0]}>
        <boxGeometry args={[2.0, 0.05, 2.0]} />
        <meshStandardMaterial 
          color="#8e9196" 
          metalness={0.9} 
          roughness={0.2} 
          wireframe={true}
        />
      </mesh>

      {/* 4. Glowing Micro-Traces (Representing logical circuits) */}
      <gridHelper 
        args={[1.7, 10, '#00f2fe', '#7f00ff']} 
        position={[0, 0.12, 0]} 
        rotation={[0, 0, 0]}
      />

      {/* 5. Pins */}
      {pins}

      {/* 6. Subtle laser engraving style text */}
      <mesh position={[0, 0.115, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 0.2]} />
        <meshBasicMaterial color="#00f2fe" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

// Background Particle cloud representing digital packets
function DataParticles({ count = 80 }) {
  const points = useRef();
  
  const tempParticles = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    tempParticles[i * 3] = (Math.random() - 0.5) * 10;
    tempParticles[i * 3 + 1] = (Math.random() - 0.5) * 10;
    tempParticles[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      points.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.02) * 0.05;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position"
          args={[tempParticles, 3]}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.06}
        color="#00f2fe"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function Canvas3D() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '350px' }}>
      <Canvas camera={{ position: [0, 2.5, 4.5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#0072ff" />
        <pointLight position={[-10, -10, -10]} intensity={1.0} color="#7f00ff" />
        <spotLight position={[0, 10, 0]} intensity={2.0} color="#00f2fe" />
        
        <SiliconChip />
        <DataParticles count={100} />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          maxPolarAngle={Math.PI / 2} 
          minPolarAngle={Math.PI / 4} 
        />
      </Canvas>
    </div>
  );
}
