import React from 'react';
import { Html } from '@react-three/drei';

export function Reboiler({ position, id, state, onClick, isSelected }) {
  const fillRatio = state.liquidLevel / 100;

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[2, 2, 6, 32]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#d1d5db'} 
          metalness={0.9} 
          roughness={0.1}
          transparent={true}
          opacity={0.5}
        />
      </mesh>
      
      {/* Liquid phase */}
      {fillRatio > 0 && (
        <mesh position={[0, -1 + fillRatio, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[1.9, 1.9, 5.8, 32]} />
          <meshStandardMaterial color="#05d59e" />
        </mesh>
      )}

      {/* Steam Tubes */}
      <mesh position={[0, -0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.5, 0.5, 6.2, 16]} />
        <meshStandardMaterial color="#fca5a5" />
      </mesh>

      <Html position={[0, 3, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          Reboiler Vapor: {state.boilupRate.toFixed(1)}
        </div>
      </Html>
    </group>
  );
}
