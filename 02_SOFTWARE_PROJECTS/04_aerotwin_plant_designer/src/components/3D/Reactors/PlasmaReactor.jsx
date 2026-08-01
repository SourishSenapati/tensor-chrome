import React from 'react';
import { Html } from '@react-three/drei';

export function PlasmaReactor({ position, id, state, onClick, isSelected }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow>
        <torusGeometry args={[1.5, 0.4, 16, 64]} />
        <meshStandardMaterial color={isSelected ? '#45f3ff' : '#8b5cf6'} metalness={0.9} roughness={0.1} emissive="#6d28d9" emissiveIntensity={0.5} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#4c1d95" emissive="#c4b5fd" emissiveIntensity={2} />
      </mesh>
      <Html position={[0, 2.5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px' }}>
          Plasma Reactor
        </div>
      </Html>
    </group>
  );
}
