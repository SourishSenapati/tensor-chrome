import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Activity, Power, Settings, Settings2, ShieldCheck, Database, FlaskConical } from 'lucide-react';
import './App.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function App() {
  const [telemetry, setTelemetry] = useState({
    isRunning: false,
    targetFlow: 5000,
    actualFlow: 0,
    monomerRatio: 45.0,
    initiatorRatio: 1.5
  });
  
  const [history, setHistory] = useState([]);
  
  // Polling backend every 500ms
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch('http://localhost:3001/api/telemetry');
        if(res.ok) {
            const data = await res.json();
            setTelemetry(data);
            setHistory(prev => {
                const newHist = [...prev, data.actualFlow];
                if(newHist.length > 50) newHist.shift();
                return newHist;
            });
        }
      } catch(e) {
          console.error("Backend offline.");
      }
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const togglePlant = async () => {
      try {
          await fetch('http://localhost:3001/api/toggle', { method: 'POST' });
      } catch(e) { console.error(e); }
  };

  const updateRecipe = async (param, val) => {
      const payload = { [param]: parseFloat(val) };
      try {
          await fetch('http://localhost:3001/api/recipe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
          });
      } catch(e) { console.error(e); }
  };

  const chartData = {
    labels: Array.from({length: 50}, (_, i) => i),
    datasets: [
        {
            label: 'Target Flow SP',
            data: Array(50).fill(telemetry.targetFlow),
            borderColor: '#eab308',
            borderDash: [5,5],
            borderWidth: 2,
            pointRadius: 0
        },
        {
            label: 'Actual Flow PV',
            data: history.length < 50 ? [...Array(50 - history.length).fill(0), ...history] : history,
            borderColor: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.1)',
            borderWidth: 2,
            pointRadius: 0,
            fill: true,
            tension: 0.1
        }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    scales: {
        y: { min: 0, max: 12000, grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
        x: { display: false }
    },
    plugins: { legend: { display: false } }
  };

  return (
    <div className="scada-container">
      <header className="scada-header">
        <div className="brand">
          <h1>CONTINUOUS EMULSION IN-LINE SCADA</h1>
          <span className="subtitle">NODE.JS ENTERPRISE BACKEND | INDUSTRY 4.0</span>
        </div>
        <div className="status-indicator">
            {telemetry.isRunning ? (
                <div className="badge badge-success"><Activity size={16} /> SYSTEM ONLINE</div>
            ) : (
                <div className="badge badge-danger"><Power size={16} /> SYSTEM STOPPED</div>
            )}
        </div>
      </header>

      <main className="dashboard">
        {/* Control Panel */}
        <div className="panel control-panel">
            <div className="panel-header">
                <Settings2 size={18} /> PROCESS PARAMETERS
            </div>
            
            <div className="control-group">
                <div className="control-label">
                    <span>Target Production Rate (L/hr)</span>
                    <span className="val-accent">{telemetry.targetFlow}</span>
                </div>
                <input 
                    type="range" min="1000" max="10000" step="500" 
                    value={telemetry.targetFlow} 
                    onChange={(e) => updateRecipe('targetFlow', e.target.value)} 
                />
            </div>

            <div className="control-group">
                <div className="control-label">
                    <span>Monomer Emulsion Ratio (%)</span>
                    <span className="val-accent">{telemetry.monomerRatio}%</span>
                </div>
                <input 
                    type="range" min="30" max="60" step="0.5" 
                    value={telemetry.monomerRatio} 
                    onChange={(e) => updateRecipe('monomerRatio', e.target.value)} 
                />
            </div>

            <div className="control-group">
                <div className="control-label">
                    <span>Initiator Feed Ratio (%)</span>
                    <span className="val-accent">{telemetry.initiatorRatio}%</span>
                </div>
                <input 
                    type="range" min="0.5" max="3.0" step="0.1" 
                    value={telemetry.initiatorRatio} 
                    onChange={(e) => updateRecipe('initiatorRatio', e.target.value)} 
                />
            </div>

            <button 
                className={`btn ${telemetry.isRunning ? 'btn-danger' : 'btn-success'}`}
                onClick={togglePlant}
            >
                {telemetry.isRunning ? 'EMERGENCY STOP (E-STOP)' : 'START CONTINUOUS FLOW'}
            </button>
        </div>

        {/* PID Chart Panel */}
        <div className="panel chart-panel">
            <div className="panel-header">
                <Activity size={18} /> PID FLOW STABILITY 
            </div>
            <div className="chart-wrapper">
                <Line data={chartData} options={chartOptions} />
            </div>
        </div>

        {/* Analytics Panel */}
        <div className="panel analytics-panel">
            <div className="panel-header">
                <Database size={18} /> REAL-TIME ANALYTICS
            </div>
            
            <div className="metric-box">
                <div className="metric-label">Actual Flow (PV)</div>
                <div className="metric-value">{telemetry.actualFlow.toFixed(0)} <span className="unit">L/h</span></div>
            </div>

            <div className="metric-box">
                <div className="metric-label">Theoretical Solids</div>
                <div className="metric-value color-success">
                    {(telemetry.monomerRatio + telemetry.initiatorRatio + 2.0).toFixed(1)} <span className="unit">%</span>
                </div>
            </div>

            <div className="metric-box">
                <div className="metric-label">Monomer Feed Demand</div>
                <div className="metric-value color-warning">
                    {((telemetry.actualFlow * telemetry.monomerRatio) / 100).toFixed(0)} <span className="unit">L/h</span>
                </div>
            </div>

            <div className="sys-log">
                <div className="log-line"><ShieldCheck size={14} /> Backend DB connected.</div>
                <div className="log-line"><FlaskConical size={14} /> Recipe loaded dynamically.</div>
                <div className="log-line">Data logged to SQLite every 5s.</div>
            </div>
        </div>

      </main>
    </div>
  );
}
