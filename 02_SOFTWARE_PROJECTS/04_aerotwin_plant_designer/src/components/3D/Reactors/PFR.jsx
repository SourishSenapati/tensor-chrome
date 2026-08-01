import React from 'react';
import { Html } from '@react-three/drei';

export function PFR({ position, id, state, onClick, isSelected }) {
  // Visual representation of a long tubular reactor (Plug Flow)
  const lengthScale = state.length / 10; // Normalize visually

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.5, 0.5, 10 * lengthScale, 32]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#9ca3af'} 
          metalness={0.7} 
          roughness={0.3}
        />
      </mesh>
      
      {/* Visual rings to indicate "plug" segments */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[(i - 2) * (2 * lengthScale), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.52, 0.05, 8, 24]} />
          <meshStandardMaterial color="#374151" />
        </mesh>
      ))}

      <Html position={[0, 1.5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          PFR {(state.conversionRate * 100).toFixed(1)}% Conv
        </div>
      </Html>
    </group>
  );
}
