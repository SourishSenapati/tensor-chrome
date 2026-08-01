import React from 'react';
import { Html } from '@react-three/drei';

export function ControlValve({ position, id, state, onClick, isSelected }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      {/* Valve Body (Two Cones) */}
      <mesh castShadow receiveShadow position={[-0.5, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.5, 1, 16]} />
        <meshStandardMaterial color={isSelected ? '#45f3ff' : '#9ca3af'} />
      </mesh>
      <mesh castShadow receiveShadow position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.5, 1, 16]} />
        <meshStandardMaterial color={isSelected ? '#45f3ff' : '#9ca3af'} />
      </mesh>

      {/* Actuator */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 1]} />
        <meshStandardMaterial color="#6b7280" />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.2, 16]} />
        <meshStandardMaterial color={state.position > 0 ? '#10b981' : '#ef4444'} />
      </mesh>

      <Html position={[0, 2.5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          Valve {state.position}%
        </div>
      </Html>
    </group>
  );
}
