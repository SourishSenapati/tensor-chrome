import React from 'react';
import { useSimulationStore } from '../../store/simulationStore';
import { Trash2 } from 'lucide-react';

export function ScadaPanel() {
  const { components, scadaSelectedId, updateComponentState, removeComponent } = useSimulationStore();
  
  if (!scadaSelectedId) return null;

  const comp = components.find(c => c.id === scadaSelectedId);
  if (!comp) return null;

  // Recursively render properties (to handle nested objects like electricalState)
  const renderProperties = (obj, path = []) => {
    return Object.keys(obj).map(key => {
      const val = obj[key];
      
      if (typeof val === 'object' && val !== null) {
        return (
          <div key={key} style={{ marginTop: '10px' }}>
            <div style={{ color: 'var(--accent-primary)', fontSize: '10px', textTransform: 'uppercase', marginBottom: '4px' }}>
              [{key}]
            </div>
            <div style={{ paddingLeft: '10px', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
              {renderProperties(val, [...path, key])}
            </div>
          </div>
        );
      }

      if (typeof val === 'number') {
        return (
          <ControlRow 
            key={key}
            label={key} 
            value={val} 
            onChange={(newVal) => {
              if (path.length === 0) {
                updateComponentState(comp.id, { [key]: parseFloat(newVal) || 0 });
              } else {
                // Handle 1 level deep nesting for now (electricalState.isOn, etc)
                const topKey = path[0];
                updateComponentState(comp.id, { 
                  [topKey]: { ...comp.state[topKey], [key]: parseFloat(newVal) || 0 }
                });
              }
            }}
          />
        );
      }
      
      if (typeof val === 'boolean') {
        return (
          <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{key}</span>
            <input 
              type="checkbox" 
              checked={val}
              onChange={(e) => {
                if (path.length === 0) {
                  updateComponentState(comp.id, { [key]: e.target.checked });
                } else {
                  const topKey = path[0];
                  updateComponentState(comp.id, { 
                    [topKey]: { ...comp.state[topKey], [key]: e.target.checked }
                  });
                }
              }}
            />
          </div>
        );
      }

      return null;
    });
  };

  return (
    <div className="glass-panel" style={{
      position: 'absolute',
      top: '80px',
      right: '20px',
      width: '320px',
      padding: '20px',
      borderRadius: 'var(--radius-lg)',
      zIndex: 10,
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
        <h3 style={{ margin: 0, color: 'var(--accent-primary)', textTransform: 'uppercase', fontSize: '14px' }}>
          PROPERTIES: {comp.type}
        </h3>
        <button 
          onClick={() => removeComponent(comp.id)}
          style={{ background: 'transparent', border: 'none', color: 'var(--accent-danger)', cursor: 'pointer' }}
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
        UID: {comp.id}
      </div>

      <div className="scada-text" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '4px', 
        maxHeight: '60vh', 
        overflowY: 'auto',
        paddingRight: '5px'
      }}>
        {renderProperties(comp.state)}
      </div>
    </div>
  );
}

function ControlRow({ label, value, onChange }) {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: '1fr 1fr', 
      alignItems: 'center',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      paddingBottom: '4px'
    }}>
      <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{label}</span>
      <input 
        type="number"
        value={Number(value).toFixed(2).replace(/\.00$/, '')}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background: 'rgba(0,0,0,0.3)',
          border: '1px solid var(--border-glass)',
          color: 'var(--accent-primary)',
          padding: '4px 8px',
          borderRadius: '4px',
          fontFamily: 'Courier New',
          fontSize: '12px',
          width: '100%',
          outline: 'none'
        }}
      />
    </div>
  );
}
