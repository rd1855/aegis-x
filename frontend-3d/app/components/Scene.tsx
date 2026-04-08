'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Sparkles, Html, Float } from '@react-three/drei';
import { useRef, useState, useMemo } from 'react';
import * as THREE from 'three';

interface Vulnerability {
  id: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
}

interface SceneProps {
  vulnerabilities: Vulnerability[];
}

function ThreatNode({
  position,
  color,
  severity,
  label,
  isHighlighted,
}: {
  position: [number, number, number];
  color: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  label: string;
  isHighlighted: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const targetScale = useRef(new THREE.Vector3(1, 1, 1));

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.5;
    const scaleValue = hovered || isHighlighted ? 1.3 : 1;
    targetScale.current.set(scaleValue, scaleValue, scaleValue);
    meshRef.current.scale.lerp(targetScale.current, 0.1);
  });

  const intensity = severity === 'HIGH' ? 0.8 : severity === 'MEDIUM' ? 0.4 : 0.2;

  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh
          ref={meshRef}
          position={position}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered || isHighlighted ? intensity * 2 : intensity}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>
      <Html position={[position[0], position[1] + 0.6, position[2]]} center>
        <div style={{
          background: 'rgba(0,0,0,0.8)',
          color: 'white',
          fontSize: '10px',
          padding: '4px 8px',
          borderRadius: '4px',
          border: '1px solid rgba(0,212,255,0.5)',
          fontFamily: 'monospace',
          whiteSpace: 'nowrap'
        }}>
          {label.length > 18 ? label.slice(0, 18) + '...' : label}
        </div>
      </Html>
    </group>
  );
}

function CentralCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5) * 0.3;
  });
  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1.2} metalness={0.9} roughness={0.1} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={1.5} distance={8} />
      <Sparkles count={40} scale={2} size={0.1} speed={0.3} />
    </group>
  );
}

function ParticleRing() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 200;
  const radius = 3.2;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle * 2) * 0.5;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);
  useFrame(({ clock }) => {
    if (particlesRef.current) particlesRef.current.rotation.y = clock.getElapsedTime() * 0.1;
  });
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} transparent opacity={0.6} />
    </points>
  );
}

export default function Scene({ vulnerabilities }: SceneProps) {
  const nodes = useMemo(() => {
    if (!vulnerabilities.length) return [];
    const angleStep = (Math.PI * 2) / vulnerabilities.length;
    const radius = 2.8;
    return vulnerabilities.map((v, idx) => {
      const angle = idx * angleStep;
      let color = '#44ff88';
      if (v.severity === 'MEDIUM') color = '#ffaa44';
      if (v.severity === 'HIGH') color = '#ff3366';
      return {
        ...v,
        pos: [Math.cos(angle) * radius, Math.sin(angle * 2) * 0.4, Math.sin(angle) * radius] as [number, number, number],
        color,
      };
    });
  }, [vulnerabilities]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas camera={{ position: [6, 4, 8], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <Stars count={1500} factor={3} fade speed={0.5} />
        <CentralCore />
        <ParticleRing />
        {nodes.map((node) => (
          <ThreatNode
            key={node.id}
            position={node.pos}
            color={node.color}
            severity={node.severity}
            label={node.title}
            isHighlighted={false}
          />
        ))}
        <OrbitControls enableZoom enablePan autoRotate autoRotateSpeed={0.6} enableDamping />
      </Canvas>
    </div>
  );
}