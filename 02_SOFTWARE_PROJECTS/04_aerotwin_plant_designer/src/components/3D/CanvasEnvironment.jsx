import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Environment } from '@react-three/drei';
import { useSimulationStore } from '../../store/simulationStore';
import { Reactor } from './Reactor';
import { StorageTank } from './StorageTank';
import { Pipe } from './Pipe';
import { CSTR } from './Reactors/CSTR';
import { PFR } from './Reactors/PFR';
import { PBR } from './Reactors/PBR';
import { HeatExchanger } from './Thermal/HeatExchanger';
import { Cyclotherm } from './Thermal/Cyclotherm';
import { Chiller } from './Thermal/Chiller';
import { Reboiler } from './Thermal/Reboiler';
import { CentrifugalPump } from './Process/CentrifugalPump';
import { ControlValve } from './Process/ControlValve';
import { DelugeValve } from './Safety/DelugeValve';
import { FireHydrant } from './Safety/FireHydrant';
import { PlasmaReactor } from './Reactors/PlasmaReactor';
import { FluidizedBed } from './Reactors/FluidizedBed';
import { Bioreactor } from './Reactors/Bioreactor';
import { PipeRouter } from './PipeRouter';

export function CanvasEnvironment() {
  const { components, handleComponentClick, scadaSelectedId } = useSimulationStore();

  const handlePointerMissed = () => {
    // Only deselect if we aren't drawing a pipe, otherwise keep state
    useSimulationStore.getState().setScadaSelection(null);
  };

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas 
        camera={{ position: [15, 15, 15], fov: 50 }} 
        onPointerMissed={handlePointerMissed}
      >
        <color attach="background" args={['#0b0c10']} />
        
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 20, 10]} intensity={1} castShadow />
        <Environment preset="city" />

        <Grid 
          infiniteGrid 
          fadeDistance={50} 
          sectionColor="#45f3ff" 
          cellColor="#1e2128" 
          sectionThickness={1} 
          cellThickness={0.5} 
        />
        
        <PipeRouter />

        {components.map((comp) => {
          const isSelected = comp.id === scadaSelectedId;
          const props = { key: comp.id, ...comp, onClick: handleComponentClick, isSelected };
          
          switch (comp.type) {
            case 'cstr': return <CSTR {...props} />;
            case 'reactor_batch': return <CSTR {...props} />; // Alias for now
            case 'pfr': return <PFR {...props} />;
            case 'pbr': return <PBR {...props} />;
            case 'heat_exchanger': return <HeatExchanger {...props} />;
            case 'cyclotherm': return <Cyclotherm {...props} />;
            case 'chiller': return <Chiller {...props} />;
            case 'reboiler': return <Reboiler {...props} />;
            case 'pump_centrifugal': return <CentrifugalPump {...props} />;
            case 'valve_control': return <ControlValve {...props} />;
            case 'deluge_valve': return <DelugeValve {...props} />;
            case 'fire_hydrant': return <FireHydrant {...props} />;
            case 'reactor': return <Reactor {...props} />;
            case 'reactor_plasma': return <PlasmaReactor {...props} />;
            case 'reactor_fluidized': return <FluidizedBed {...props} />;
            case 'bioreactor': return <Bioreactor {...props} />;
            case 'tank': return <StorageTank {...props} />;
            case 'pipe': return <Pipe {...props} />;
            default: return null;
          }
        })}

        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}
