import React from 'react';
import { Html } from '@react-three/drei';

export function FireHydrant({ position, id, state, onClick, isSelected }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.3, 0.4, 1, 16]} />
        <meshStandardMaterial color="#ef4444" metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#ef4444" metalness={0.4} />
      </mesh>
      
      {/* Side nozzles */}
      <mesh position={[0.4, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 16]} />
        <meshStandardMaterial color="#d1d5db" />
      </mesh>
      <mesh position={[-0.4, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 16]} />
        <meshStandardMaterial color="#d1d5db" />
      </mesh>

      <Html position={[0, 1.8, 0]} center>
        <div className="glass-panel" style={{ padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '10px', whiteSpace: 'nowrap' }}>
          Fire Hydrant
        </div>
      </Html>
    </group>
  );
}
