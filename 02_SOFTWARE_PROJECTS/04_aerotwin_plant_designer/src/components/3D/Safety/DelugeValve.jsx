import React from 'react';
import { Html } from '@react-three/drei';

export function DelugeValve({ position, id, state, onClick, isSelected }) {
  const isTriggered = state.safetyState?.triggered;

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={isTriggered ? '#ef4444' : (isSelected ? '#45f3ff' : '#6b7280')} metalness={0.7} />
      </mesh>
      
      {/* Sprinkler Head visual */}
      <mesh position={[0, 0.8, 0]}>
        <coneGeometry args={[0.3, 0.6, 16]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
      
      {/* Visual Water Spray if triggered */}
      {isTriggered && (
        <mesh position={[0, -2, 0]}>
          <coneGeometry args={[3, 4, 32]} />
          <meshStandardMaterial color="#60a5fa" transparent opacity={0.3} />
        </mesh>
      )}

      <Html position={[0, 1.5, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap', background: isTriggered ? 'rgba(239, 68, 68, 0.8)' : 'rgba(30, 33, 40, 0.6)' }}>
          Deluge {isTriggered ? 'ACTIVE' : 'STANDBY'}
        </div>
      </Html>
    </group>
  );
}
