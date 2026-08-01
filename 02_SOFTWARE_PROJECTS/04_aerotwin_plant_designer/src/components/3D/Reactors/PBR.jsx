import React from 'react';
import { Html } from '@react-three/drei';

export function PBR({ position, id, state, onClick, isSelected }) {
  // Visual representation of a Packed Bed Reactor
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[2, 2, 8, 32]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#9ca3af'} 
          metalness={0.8} 
          roughness={0.2}
          transparent={true}
          opacity={0.7}
        />
      </mesh>
      
      {/* Visual Catalyst Bed */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[1.9, 1.9, 4, 32]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.9} />
      </mesh>

      <Html position={[0, 4.5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          PBR ΔP: {state.pressureDrop.toFixed(2)}
        </div>
      </Html>
    </group>
  );
}
