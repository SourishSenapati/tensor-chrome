import React, { useState } from 'react';
import { useSimulationStore } from '../../store/simulationStore';
import { Play, Square, Menu } from 'lucide-react';

export function Toolbar() {
  const { addComponent, isRunning, toggleSimulation, isDrawingPipe, togglePipeDrawing } = useSimulationStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const spawn = (type) => {
    addComponent(type, [(Math.random() - 0.5) * 25, 0, (Math.random() - 0.5) * 25]);
    setMenuOpen(false);
  };

  return (
    <>
      <div className="glass-panel" style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '15px',
        padding: '10px 20px',
        borderRadius: 'var(--radius-lg)',
        zIndex: 10,
      }}>
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ ...btnStyle, background: menuOpen ? 'rgba(69, 243, 255, 0.2)' : 'transparent' }}
        >
          <Menu size={18} />
          <span>TOOL PALETTES</span>
        </button>

        <div style={{ display: 'flex', gap: '10px', borderLeft: '1px solid var(--border-glass)', paddingLeft: '15px', borderRight: '1px solid var(--border-glass)', paddingRight: '15px' }}>
          <button 
            onClick={togglePipeDrawing}
            style={{ ...btnStyle, background: isDrawingPipe ? 'rgba(59, 130, 246, 0.3)' : 'transparent', color: isDrawingPipe ? '#60a5fa' : 'var(--text-primary)' }}
          >
            <span>{isDrawingPipe ? 'CANCEL PIPING' : 'DRAW PIPE'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={toggleSimulation}
            style={{ ...btnStyle, color: isRunning ? 'var(--accent-danger)' : 'var(--accent-success)' }}
          >
            {isRunning ? <Square size={18} /> : <Play size={18} />}
            <span>{isRunning ? 'HALT SIMULATION' : 'RUN PHYSICS'}</span>
          </button>
        </div>
      </div>

      {/* The Collapsible Mega-Menu for all Component Types */}
      {menuOpen && (
        <div className="glass-panel" style={{
          position: 'absolute',
          top: '80px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          maxHeight: '70vh',
          overflowY: 'auto',
          padding: '20px',
          borderRadius: 'var(--radius-lg)',
          zIndex: 10,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          background: 'rgba(20, 24, 34, 0.95)',
          border: '1px solid var(--border-glass)',
          marginTop: '20px',
          backdropFilter: 'blur(10px)'
        }}>
          <Category title="Process Equipment">
            <Item onClick={() => spawn('reactor_batch')}>Batch Reactor</Item>
            <Item onClick={() => spawn('cstr')}>CSTR</Item>
            <Item onClick={() => spawn('pfr')}>PFR</Item>
            <Item onClick={() => spawn('reactor_fluidized')}>Fluidized Bed</Item>
            <Item onClick={() => spawn('reactor_plasma')}>Plasma Reactor</Item>
            <Item onClick={() => spawn('bioreactor')}>Bioreactor</Item>
          </Category>
          
          <Category title="Pumps & Compressors">
            <Item onClick={() => spawn('pump_centrifugal')}>Centrifugal Pump</Item>
            <Item onClick={() => spawn('pump_diaphragm')}>Diaphragm Pump</Item>
            <Item onClick={() => spawn('compressor_axial')}>Axial Compressor</Item>
            <Item onClick={() => spawn('compressor_screw')}>Screw Compressor</Item>
          </Category>

          <Category title="Thermal & Separation">
            <Item onClick={() => spawn('heat_exchanger')}>Shell & Tube HX</Item>
            <Item onClick={() => spawn('chiller')}>Chiller Unit</Item>
            <Item onClick={() => spawn('reboiler')}>Kettle Reboiler</Item>
            <Item onClick={() => spawn('cyclotherm')}>Cyclotherm</Item>
            <Item onClick={() => spawn('distillation_column')}>Distillation Col.</Item>
            <Item onClick={() => spawn('centrifuge')}>Centrifuge</Item>
          </Category>

          <Category title="Control & Safety">
            <Item onClick={() => spawn('valve_control')}>Control Valve</Item>
            <Item onClick={() => spawn('valve_safety')}>Safety Valve (PSV)</Item>
            <Item onClick={() => spawn('flowmeter_coriolis')}>Coriolis Flowmeter</Item>
            <Item onClick={() => spawn('plc_node')}>PLC Node</Item>
            <Item onClick={() => spawn('mcc')}>Motor Control Center</Item>
            <Item onClick={() => spawn('deluge_valve')}>Deluge Valve (Fire)</Item>
            <Item onClick={() => spawn('fire_hydrant')}>Fire Hydrant</Item>
          </Category>
        </div>
      )}
    </>
  );
}

function Category({ title, children }) {
  return (
    <div>
      <h4 style={{ color: 'var(--accent-primary)', fontSize: '12px', marginBottom: '10px', textTransform: 'uppercase', borderBottom: '1px solid var(--border-glass)', paddingBottom: '4px' }}>
        {title}
      </h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {children}
      </div>
    </div>
  );
}

function Item({ onClick, children }) {
  return (
    <button onClick={onClick} style={{
      background: 'rgba(0,0,0,0.3)',
      border: '1px solid rgba(255,255,255,0.05)',
      color: 'var(--text-secondary)',
      padding: '6px 8px',
      textAlign: 'left',
      fontSize: '11px',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'all 0.2s',
    }}
    onMouseEnter={(e) => { e.target.style.background = 'rgba(69, 243, 255, 0.1)'; e.target.style.color = '#fff'; }}
    onMouseLeave={(e) => { e.target.style.background = 'rgba(0,0,0,0.3)'; e.target.style.color = 'var(--text-secondary)'; }}
    >
      {children}
    </button>
  );
}

const btnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  border: '1px solid var(--border-glass)',
  color: 'var(--text-primary)',
  padding: '8px 12px',
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  fontFamily: 'var(--font-family)',
  fontWeight: 600,
  fontSize: '14px',
};
