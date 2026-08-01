import React from 'react';

export function Pipe({ position, id, state, onClick, isSelected }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 6, 16]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#cccccc'} 
          metalness={0.9} 
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}
