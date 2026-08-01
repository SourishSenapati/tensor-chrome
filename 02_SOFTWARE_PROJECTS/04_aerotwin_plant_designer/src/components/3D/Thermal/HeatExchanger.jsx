import React from 'react';
import { Html } from '@react-three/drei';

export function HeatExchanger({ position, id, state, onClick, isSelected }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      {/* Shell */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 6, 32]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#4b5563'} 
          metalness={0.8} 
          roughness={0.2}
        />
      </mesh>
      
      {/* Tube visual indicators */}
      <mesh position={[0, 0, 1.55]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.5, 5, 0.1]} />
        <meshStandardMaterial color="#9ca3af" />
      </mesh>
      <mesh position={[0, 0, -1.55]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.5, 5, 0.1]} />
        <meshStandardMaterial color="#9ca3af" />
      </mesh>

      <Html position={[0, 3.5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          HX Nu: {state.nusseltNumber.toFixed(0)}
        </div>
      </Html>
    </group>
  );
}
