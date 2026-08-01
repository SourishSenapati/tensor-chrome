import React, { useState } from 'react';
import { Network, Send, FlaskConical, DollarSign, BarChart3, Database } from 'lucide-react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import './App.css';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function App() {
  const [params, setParams] = useState({ opacity: 85, scrub: 1000, maxCost: 2.0 });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scadaStatus, setScadaStatus] = useState("DISCONNECTED");

  const optimize = async () => {
      setLoading(true);
      try {
          const res = await fetch('http://localhost:3003/api/optimize', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  targetOpacity: params.opacity,
                  minScrub: params.scrub,
                  maxCost: params.maxCost
              })
          });
          const data = await res.json();
          if(data.success) {
              setResult(data);
          }
      } catch(e) { console.error(e); }
      setLoading(false);
  };

  const dispatchToScada = async () => {
      if(!result) return;
      setScadaStatus("DISPATCHING...");
      
      try {
          // Attempt cross-talk to SCADA backend on port 3001
          const res = await fetch('http://localhost:3001/api/recipe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  monomerRatio: parseFloat(result.scadaIntegration.monomerRatio)
              })
          });
          if(res.ok) {
              setTimeout(() => setScadaStatus("RECIPE SYNCED TO SCADA"), 1000);
          } else {
              setScadaStatus("SCADA OFFLINE");
          }
      } catch(e) {
          setScadaStatus("SCADA OFFLINE");
      }
  };

  const chartData = result ? {
      labels: Object.keys(result.formula).filter(k => result.formula[k] > 0),
      datasets: [{
          data: Object.values(result.formula).filter(v => v > 0),
          backgroundColor: ['#3b82f6', '#f8fafc', '#94a3b8', '#e2e8f0', '#f59e0b', '#10b981'],
          borderWidth: 0,
          hoverOffset: 4
      }]
  } : null;

  return (
    <div className="nexus-container">
      <header className="nexus-header">
        <div className="brand">
          <h1><Network className="inline-icon" /> PROJECT TITAN: MES NEXUS</h1>
          <span className="subtitle">VERTICAL INTEGRATION COMMAND CENTER (ERP / SCADA / R&D)</span>
        </div>
        <div className="badge badge-success">
            <Database size={16} /> 
            ORACLE ONLINE
        </div>
      </header>

      <main className="dashboard">
        
        {/* R&D Constraints */}
        <div className="panel inputs">
            <div className="panel-header"><FlaskConical size={18} /> R&D PERFORMANCE CONSTRAINTS</div>
            
            <div className="control-group">
                <label>Target Opacity (Contrast Ratio) <span className="val">{params.opacity}%</span></label>
                <input type="range" min="60" max="98" value={params.opacity} onChange={e => setParams({...params, opacity: parseInt(e.target.value)})} />
            </div>

            <div className="control-group">
                <label>Minimum Scrub Resistance (Cycles) <span className="val">{params.scrub}</span></label>
                <input type="range" min="100" max="5000" step="100" value={params.scrub} onChange={e => setParams({...params, scrub: parseInt(e.target.value)})} />
            </div>

            <button className="btn btn-primary" onClick={optimize} disabled={loading}>
                {loading ? 'RUNNING SIMPLEX LP SOLVER...' : 'GENERATE LEAST-COST FORMULA'}
            </button>
        </div>

        {/* Formulation Output */}
        <div className="panel outputs">
            <div className="panel-header"><BarChart3 size={18} /> AI OPTIMIZED FORMULATION (100L BATCH)</div>
            
            {result ? (
                <div className="result-grid">
                    <div className="chart-box">
                        <Doughnut data={chartData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: {color: '#94a3b8'} } } }} />
                    </div>
                    <div className="metrics">
                        <div className="metric-box">
                            <div className="m-title">Cost Per Liter</div>
                            <div className="m-val text-accent"><DollarSign size={24} className="inline-icon"/> {result.costPerLiter}</div>
                            <div className="m-sub">Mathematically Proven Minimum</div>
                        </div>
                        <div className="metric-box">
                            <div className="m-title">System Feasibility</div>
                            <div className={`m-val ${result.feasible ? 'text-success' : 'text-danger'}`}>
                                {result.feasible ? 'FEASIBLE' : 'INFEASIBLE'}
                            </div>
                            <div className="m-sub">Constraints Satisfied</div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="empty-state">Awaiting constraint parameters...</div>
            )}
        </div>

        {/* Vertical Integration / SCADA Push */}
        <div className="panel integration">
            <div className="panel-header"><Send size={18} /> VERTICAL INTEGRATION PIPELINE</div>
            
            {result ? (
                <div className="integration-actions">
                    <div className="sync-box">
                        <h3>1. Upstream SCADA Sync</h3>
                        <p>Dispatch optimal monomer ratios to Continuous Emulsion Plant (Port 3001).</p>
                        <div className="payload-preview">
                            <code>POST /api/recipe</code>
                            <br/>
                            <code>{`{ "monomerRatio": ${result.scadaIntegration.monomerRatio} }`}</code>
                        </div>
                        <button className="btn btn-secondary" onClick={dispatchToScada}>
                            {scadaStatus === "DISCONNECTED" ? "SYNC WITH SCADA" : scadaStatus}
                        </button>
                    </div>

                    <div className="sync-box mt-4">
                        <h3>2. Downstream Color Sync</h3>
                        <p>Pass generic tint base to Neural Color Engine for precise Lab matching.</p>
                        <button className="btn btn-disabled" disabled>NEURAL ENGINE AWAITING BATCH</button>
                    </div>
                </div>
            ) : (
                <div className="empty-state">Generate formula to unlock integration pipeline.</div>
            )}
        </div>

      </main>
    </div>
  );
}
