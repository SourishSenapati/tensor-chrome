import React, { useRef } from 'react';
import { Html } from '@react-three/drei';

export function StorageTank({ position, id, state, onClick, isSelected }) {
  const fillRatio = state.level / state.maxCapacity;

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      {/* Tank Shell */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[3, 3, 8, 32]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#aaaaaa'} 
          metalness={0.6} 
          roughness={0.4}
          transparent={true}
          opacity={0.4}
        />
      </mesh>

      {/* Fluid inside */}
      {fillRatio > 0 && (
        <mesh position={[0, -4 + (8 * fillRatio) / 2, 0]}>
          <cylinderGeometry args={[2.9, 2.9, 8 * fillRatio, 32]} />
          <meshStandardMaterial color="#05d59e" metalness={0.1} roughness={0.1} />
        </mesh>
      )}

      {/* Floating Label */}
      <Html position={[0, 5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '12px', whiteSpace: 'nowrap' }}>
          Tank {Math.round(fillRatio * 100)}%
        </div>
      </Html>
    </group>
  );
}
