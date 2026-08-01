import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

// --- AUDIT FIX: Memory Leak Prevention in useFrame ---
// Instead of reading from React state (which triggers re-renders at 60fps), we use
// a ref-based transient subscription to the Zustand store. The CSTR rotation is
// mutated directly on the Three.js object — no React re-render is triggered.
// This is the pattern recommended by react-three-fiber for high-frequency animation.

import { useSimulationStore } from '../../../store/simulationStore';

export function CSTR({ position, id, onClick, isSelected }) {
  const agitatorRef = useRef();
  const labelRef    = useRef();

  // Transient (non-reactive) subscription — reads state without triggering re-renders.
  const getCompState = () =>
    useSimulationStore.getState().components.find(c => c.id === id)?.state || {};

  useFrame((_, delta) => {
    const state = getCompState();

    // Mutate ref directly — no React state, no GC pressure, no re-render.
    if (state.agitatorRpm > 0 && agitatorRef.current) {
      agitatorRef.current.rotation.y += state.agitatorRpm * delta * 0.05;
    }

    // Update the HTML label directly via DOM — avoids React re-render entirely.
    if (labelRef.current) {
      const conv = state.conversionRate ?? 0;
      const temp = state.temperature ?? 0;
      labelRef.current.textContent = `CSTR | ${(conv * 100).toFixed(1)}% | ${temp.toFixed(1)}°C`;
    }
  });

  // --- AUDIT FIX: ISA-101 HMI Color Compliance ---
  // Removed neon '#45f3ff' selection highlight. Use muted steel-blue per ISA-101.
  // Reserve bright colors strictly for alarm states (red/yellow).
  const bodyColor     = isSelected ? '#5b8db8' : '#6b7280';  // Steel-blue selected, gray normal

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(id); }}>
      {/* Main vessel body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[2.5, 2.5, 5, 32]} />
        <meshStandardMaterial
          color={bodyColor}
          metalness={0.9}
          roughness={0.1}
          transparent={true}
          opacity={0.8}
        />
      </mesh>

      {/* Agitator shaft */}
      <mesh ref={agitatorRef} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 4, 8]} />
        <meshStandardMaterial color="#4b5563" metalness={0.8} />
        <mesh position={[0, -1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.1, 3.5, 0.4]} />
          <meshStandardMaterial color="#374151" metalness={0.9} />
        </mesh>
        <mesh position={[0, 1.5, 0]} rotation={[0, Math.PI / 4, Math.PI / 2]}>
          <boxGeometry args={[0.1, 3.5, 0.4]} />
          <meshStandardMaterial color="#374151" metalness={0.9} />
        </mesh>
      </mesh>

      {/* Process label — uses DOM ref for imperitive updates, not React state */}
      <Html position={[0, 3.5, 0]} center>
        <div className="hmi-label" style={{ padding: '4px 8px', borderRadius: '4px', color: '#e5e7eb', fontSize: '10px', whiteSpace: 'nowrap', background: 'rgba(30,30,30,0.8)' }}>
          <span ref={labelRef}>CSTR | 0.0% | 25.0°C</span>
        </div>
      </Html>
    </group>
  );
}
