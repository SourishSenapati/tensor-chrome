import React from 'react';
import { Html } from '@react-three/drei';

export function Bioreactor({ position, id, state, onClick, isSelected }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow position={[0, 1, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 2, 32]} />
        <meshStandardMaterial color={isSelected ? '#45f3ff' : '#10b981'} transparent opacity={0.6} />
      </mesh>
      {/* Internal Agitator */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 1.8]} />
        <meshStandardMaterial color="#d1d5db" />
      </mesh>
      <Html position={[0, 2.5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px' }}>
          Bioreactor (Fermenter)
        </div>
      </Html>
    </group>
  );
}
