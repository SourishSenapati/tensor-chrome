import React, { useEffect } from 'react'
import { CanvasEnvironment } from './components/3D/CanvasEnvironment'
import { Toolbar } from './components/UI/Toolbar'
import { ScadaPanel } from './components/UI/ScadaPanel'
import { useSimulationStore } from './store/simulationStore'
import { runPhysicsStep } from './engine/thermodynamics'
import './components/UI/Branding.css'

// --- AUDIT FIX: Fixed-timestep physics loop decoupled from requestAnimationFrame ---
// The physics engine is driven by a fixed 50ms (20 Hz) tick so frame-rate drops
// or inactive tabs cannot cause deltaTime spikes that make the simulation numerically
// unstable. requestAnimationFrame is still used only for 3D rendering.
const PHYSICS_TICK_MS = 50; // 20 Hz fixed step

function App() {
  const isRunning = useSimulationStore(state => state.isRunning);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      const dt = PHYSICS_TICK_MS / 1000; // constant deltaTime in seconds
      runPhysicsStep(useSimulationStore.getState(), dt);
    }, PHYSICS_TICK_MS);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  return (
    <>
      <Toolbar />
      <ScadaPanel />
      <CanvasEnvironment />
      <BrandingOverlay />
    </>
  )
}

// --- AUDIT FIX: Extracted branding into its own component with a CSS class ---
// Inline styles removed from the App render tree per ISA-101 / component structure audit.
function BrandingOverlay() {
  return (
    <div className="branding-overlay">
      <strong className="branding-title">SPECTRACHROMATIX PLANT ARCHITECT</strong>
      <span>INDEPENDENT ENGINEERING PROJECT</span>
      <span>DEVELOPED BY MR SOURISH SENAPATI</span>
      <span className="branding-disclaimer">
        * Side project developed during a summer internship. Not official Berger Paints property.
      </span>
    </div>
  );
}

export default App
