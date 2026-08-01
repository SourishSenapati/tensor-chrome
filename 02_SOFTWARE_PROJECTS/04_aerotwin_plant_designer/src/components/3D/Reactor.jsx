import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

export function Reactor({ position, id, state, onClick, isSelected }) {
  const meshRef = useRef();
  const agitatorRef = useRef();

  useFrame((state_, delta) => {
    if (state.agitatorSpeed > 0 && agitatorRef.current) {
      agitatorRef.current.rotation.y += state.agitatorSpeed * delta * 0.1;
    }
  });

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      {/* Reactor Body */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <cylinderGeometry args={[2, 2, 6, 32]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#aaaaaa'} 
          metalness={0.8} 
          roughness={0.2}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
      
      {/* Agitator shaft */}
      <mesh ref={agitatorRef} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 5, 8]} />
        <meshStandardMaterial color="#555555" metalness={0.9} />
        {/* Blade */}
        <mesh position={[0, -2, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.1, 3, 0.5]} />
          <meshStandardMaterial color="#555555" metalness={0.9} />
        </mesh>
      </mesh>

      {/* Heating Jacket */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[2.2, 2.2, 4, 32]} />
        <meshStandardMaterial 
          color={state.temperature > 80 ? '#ff2a6d' : '#444444'} 
          metalness={0.5} 
          roughness={0.5}
          wireframe={true}
        />
      </mesh>

      {/* Floating Label */}
      <Html position={[0, 4, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '12px', whiteSpace: 'nowrap' }}>
          Reactor {state.temperature.toFixed(1)}°C
        </div>
      </Html>
    </group>
  );
}
