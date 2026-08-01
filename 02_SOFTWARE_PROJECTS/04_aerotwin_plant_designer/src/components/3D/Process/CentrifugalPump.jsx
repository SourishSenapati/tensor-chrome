import React from 'react';
import { Html } from '@react-three/drei';

export function CentrifugalPump({ position, id, state, onClick, isSelected }) {
  const isOn = state.electricalState?.isOn;
  
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      {/* Motor casing */}
      <mesh castShadow receiveShadow position={[-1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.8, 0.8, 2, 16]} />
        <meshStandardMaterial color={isSelected ? '#45f3ff' : '#1e3a8a'} metalness={0.6} />
      </mesh>
      
      {/* Pump Volute */}
      <mesh castShadow receiveShadow position={[0.5, 0, 0]}>
        <torusGeometry args={[0.6, 0.4, 16, 32]} />
        <meshStandardMaterial color={isSelected ? '#45f3ff' : '#4b5563'} metalness={0.8} />
      </mesh>

      <Html position={[0, 2, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          Pump {isOn ? 'RUNNING' : 'STOPPED'}<br/>
          {state.electricalState?.powerDrawKw.toFixed(2)} kW
        </div>
      </Html>
    </group>
  );
}
