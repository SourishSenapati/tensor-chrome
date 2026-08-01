import React from 'react';
import { Html } from '@react-three/drei';

export function FluidizedBed({ position, id, state, onClick, isSelected }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow position={[0, 1.5, 0]}>
        <cylinderGeometry args={[1, 0.8, 3, 16]} />
        <meshStandardMaterial color={isSelected ? '#45f3ff' : '#d97706'} metalness={0.5} />
      </mesh>
      {/* Fluidization grid at bottom */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.2, 16]} />
        <meshStandardMaterial color="#92400e" />
      </mesh>
      <Html position={[0, 3.5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px' }}>
          Fluidized Bed
        </div>
      </Html>
    </group>
  );
}
