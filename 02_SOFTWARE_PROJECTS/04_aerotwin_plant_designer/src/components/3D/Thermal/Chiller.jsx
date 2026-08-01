import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

export function Chiller({ position, id, state, onClick, isSelected }) {
  const fanRef = useRef();

  useFrame((state_, delta) => {
    if (state.activeLoad > 0 && fanRef.current) {
      fanRef.current.rotation.y += 10 * delta; // Spin fan when active
    }
  });

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      {/* Compressor/Condenser Box */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3, 3, 3]} />
        <meshStandardMaterial 
          color={isSelected ? '#45f3ff' : '#1e3a8a'} 
          metalness={0.5} 
          roughness={0.5}
        />
      </mesh>
      
      {/* Cooling Fan */}
      <mesh ref={fanRef} position={[0, 1.55, 0]}>
        <cylinderGeometry args={[1, 1, 0.1, 16]} />
        <meshStandardMaterial color="#000" />
      </mesh>

      <Html position={[0, 3, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          Chiller {state.coolantTemp.toFixed(1)}°C
        </div>
      </Html>
    </group>
  );
}
