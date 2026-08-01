import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import Papa from 'papaparse';

import chemicalsCsv from '../database/chemicals.csv?raw';
import reactionsCsv from '../database/reactions.csv?raw';
import materialsCsv from '../database/materials.csv?raw';

const chemicalsDB = Papa.parse(chemicalsCsv, { header: true, dynamicTyping: true }).data;
const reactionsDB = Papa.parse(reactionsCsv, { header: true, dynamicTyping: true }).data;
const materialsDB = Papa.parse(materialsCsv, { header: true, dynamicTyping: true }).data;

// Archetype generator for the ECS
const generateArchetype = (type) => {
  const base = {
    electricalState: { powerDrawKw: 0, isOn: false },
    controlState: { setPoint: 0, processValue: 0, output: 0 },
  };

  switch (type) {
    case 'reactor_batch':
    case 'cstr':
      return { ...base, volume: 1000, level: 50, temperature: 25, pressure: 1, agitatorRpm: 0, species: {}, enthalpy: 0 };
    case 'pfr':
      return { ...base, length: 10, diameter: 0.5, temperature: 25, pressureDrop: 0, species: {} };
    case 'heat_exchanger':
      return { ...base, area: 50, uValue: 500, hotInTemp: 100, coldInTemp: 25 };
    case 'pump_centrifugal':
      return { ...base, head: 50, flowRate: 0, efficiency: 0.75, ratedPowerKw: 10 };
    case 'valve_control':
      return { ...base, position: 0, cv: 100 };
    default:
      return base;
  }
};

export const useSimulationStore = create((set, get) => ({
  components: [], // The Entities
  connections: [], // The Graph Edges (type: 'fluid', 'electrical', 'signal')
  
  registries: {
    chemicals: chemicalsDB,
    reactions: reactionsDB,
    materials: materialsDB
  },

  isRunning: false,
  scadaSelectedId: null,
  
  // Pipe Routing State
  isDrawingPipe: false,
  pipeStartComponentId: null,

  togglePipeDrawing: () => set((state) => ({ 
    isDrawingPipe: !state.isDrawingPipe, 
    pipeStartComponentId: null,
    scadaSelectedId: null
  })),

  handleComponentClick: (id) => {
    const { isDrawingPipe, pipeStartComponentId, addConnection } = get();
    
    if (isDrawingPipe) {
      if (!pipeStartComponentId) {
        set({ pipeStartComponentId: id });
      } else if (pipeStartComponentId !== id) {
        // Complete the connection
        addConnection(pipeStartComponentId, id, 'fluid');
        set({ isDrawingPipe: false, pipeStartComponentId: null });
      }
    } else {
      set({ scadaSelectedId: id });
    }
  },

  addComponent: (type, position) => {
    const id = uuidv4();
    set((state) => ({
      components: [...state.components, { id, type, position, state: generateArchetype(type) }]
    }));
  },

  addConnection: (fromId, toId, type = 'fluid') => {
    const id = uuidv4();
    set((state) => ({
      connections: [...state.connections, { id, fromId, toId, type }]
    }));
  },

  removeComponent: (id) => set((state) => ({
    components: state.components.filter(c => c.id !== id),
    connections: state.connections.filter(c => c.fromId !== id && c.toId !== id)
  })),

  updateComponentState: (id, newState) => set((state) => ({
    components: state.components.map(c => 
      c.id === id ? { ...c, state: { ...c.state, ...newState } } : c
    )
  })),

  setScadaSelection: (id) => set({ scadaSelectedId: id }),
  toggleSimulation: () => set((state) => ({ isRunning: !state.isRunning })),
  
  // Expose fast bulk update for the RK4 solver
  bulkUpdate: (newComponents, newConnections) => set({ components: newComponents, connections: newConnections })
}));
