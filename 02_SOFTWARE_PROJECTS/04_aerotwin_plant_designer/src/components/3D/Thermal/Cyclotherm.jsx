import React from 'react';
import { Html } from '@react-three/drei';

export function Cyclotherm({ position, id, state, onClick, isSelected }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      {/* Main Furnace Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[4, 3, 4]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#374151'} 
          metalness={0.6} 
          roughness={0.6}
        />
      </mesh>
      
      {/* Burner / Exhaust */}
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.5, 0.8, 2, 16]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>

      {/* Radiant Glow (simulating heat) */}
      <mesh position={[0, 0, 2.01]}>
        <planeGeometry args={[2, 1]} />
        <meshStandardMaterial 
          color={state.fluidTemp > 200 ? '#ff2a6d' : '#4b5563'} 
          emissive={state.fluidTemp > 200 ? '#ff2a6d' : '#000'}
          emissiveIntensity={state.fluidTemp > 200 ? (state.fluidTemp - 200) / 100 : 0}
        />
      </mesh>

      <Html position={[0, 4, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          Cyclo {state.fluidTemp.toFixed(1)}°C
        </div>
      </Html>
    </group>
  );
}
