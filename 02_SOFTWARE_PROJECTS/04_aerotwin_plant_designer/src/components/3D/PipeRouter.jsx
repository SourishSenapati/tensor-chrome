import React from 'react';
import { QuadraticBezierLine } from '@react-three/drei';
import { useSimulationStore } from '../../store/simulationStore';

export function PipeRouter() {
  const { components, connections } = useSimulationStore();

  return (
    <>
      {connections.map((conn) => {
        const fromComp = components.find(c => c.id === conn.fromId);
        const toComp = components.find(c => c.id === conn.toId);
        
        if (!fromComp || !toComp) return null;

        // Start and end points based on component positions
        const start = fromComp.position;
        const end = toComp.position;

        // Calculate a control point for the curve (Manhattan-ish routing)
        // We lift it slightly in Y and route it based on distance
        const midX = (start[0] + end[0]) / 2;
        const midZ = (start[2] + end[2]) / 2;
        const distance = Math.sqrt(Math.pow(end[0] - start[0], 2) + Math.pow(end[2] - start[2], 2));
        
        const controlPoint = [midX, Math.max(start[1], end[1]) + distance * 0.2 + 2, midZ];

        return (
          <QuadraticBezierLine
            key={conn.id}
            start={start}
            end={end}
            mid={controlPoint}
            color={conn.type === 'fluid' ? '#3b82f6' : (conn.type === 'electrical' ? '#f59e0b' : '#10b981')}
            lineWidth={3}
            dashed={false}
          />
        );
      })}
    </>
  );
}
