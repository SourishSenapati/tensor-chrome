import React, { useState, useEffect } from 'react';
import { Pipette, Cpu, Fingerprint, Search, ShieldCheck } from 'lucide-react';
import './App.css';

export default function App() {
  const [lab, setLab] = useState({ l: 85, a: -12, b: 24 });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelStatus, setModelStatus] = useState("WARMING UP");

  useEffect(() => {
    // Check model status
    const checkStatus = async () => {
        try {
            const res = await fetch('http://localhost:3002/api/status');
            if(res.ok) {
                const data = await res.json();
                setModelStatus(data.model);
            }
        } catch(e) {}
    };
    const interval = setInterval(checkStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  const handlePredict = async () => {
      setLoading(true);
      try {
          const res = await fetch('http://localhost:3002/api/predict', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(lab)
          });
          const data = await res.json();
          if(data.success) {
              setPrediction(data);
          }
      } catch(e) {
          console.error(e);
      }
      setLoading(false);
  };

  // Convert Lab to roughly visually similar Hex for preview
  const getHexFromLab = () => {
      // Very naive conversion just for UI mock
      let r = lab.l * 2.5 + lab.a * 1.5;
      let g = lab.l * 2.5 - lab.a * 0.5 - lab.b * 0.5;
      let b_col = lab.l * 2.5 - lab.b * 1.5;
      
      r = Math.max(0, Math.min(255, Math.floor(r)));
      g = Math.max(0, Math.min(255, Math.floor(g)));
      b_col = Math.max(0, Math.min(255, Math.floor(b_col)));
      
      return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b_col.toString(16).padStart(2,'0')}`;
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="brand">
          <h1>NEURAL COLOR MATCHING ENGINE</h1>
          <span className="subtitle">L*a*b* SPECTROPHOTOMETRY DEEP LEARNING</span>
        </div>
        <div className="badge badge-success">
            <Cpu size={16} /> 
            MODEL: {modelStatus}
        </div>
      </header>

      <main className="content">
        <div className="panel input-panel">
            <div className="panel-header">
                <Search size={18} /> TARGET CIELAB COORDINATES
            </div>
            
            <div className="color-preview" style={{ backgroundColor: getHexFromLab() }}>
                <span>TARGET VISUAL</span>
            </div>

            <div className="sliders">
                <div className="control-group">
                    <label>Lightness (L*) <span className="val">{lab.l}</span></label>
                    <input type="range" min="0" max="100" value={lab.l} onChange={e => setLab({...lab, l: parseInt(e.target.value)})} />
                </div>
                <div className="control-group">
                    <label>Green/Red (a*) <span className="val">{lab.a}</span></label>
                    <input type="range" min="-128" max="127" value={lab.a} onChange={e => setLab({...lab, a: parseInt(e.target.value)})} />
                </div>
                <div className="control-group">
                    <label>Blue/Yellow (b*) <span className="val">{lab.b}</span></label>
                    <input type="range" min="-128" max="127" value={lab.b} onChange={e => setLab({...lab, b: parseInt(e.target.value)})} />
                </div>
            </div>

            <button className="btn btn-primary" onClick={handlePredict} disabled={loading || modelStatus !== "READY"}>
                {loading ? "INFERENCING..." : "GENERATE COLORANT FORMULA"}
            </button>
        </div>

        <div className="panel output-panel">
            <div className="panel-header">
                <Pipette size={18} /> PREDICTED TINTING FORMULA
            </div>
            
            {prediction ? (
                <>
                    <div className="formula-grid">
                        {Object.entries(prediction.formula).map(([colorant, ml]) => (
                            <div className="formula-item" key={colorant}>
                                <div className="c-name">{colorant}</div>
                                <div className="c-vol">{ml} <span className="unit">mL</span></div>
                            </div>
                        ))}
                    </div>

                    <div className="metrics">
                        <div className="metric">
                            <div className="m-label">Predicted ΔE (Color Difference)</div>
                            <div className={`m-val ${prediction.deltaE < 0.2 ? 'text-success' : 'text-warning'}`}>
                                {prediction.deltaE}
                            </div>
                            <div className="m-sub">Human eye cannot detect &lt; 0.5</div>
                        </div>
                        <div className="metric">
                            <div className="m-label">Network Confidence</div>
                            <div className="m-val text-success">
                                {(prediction.confidence * 100).toFixed(1)}%
                            </div>
                            <div className="m-sub"><ShieldCheck size={12}/> Based on 100k training epochs</div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="empty-state">
                    <Fingerprint size={48} className="text-muted" />
                    <p>Enter L*a*b* coordinates from spectrophotometer to predict perfect zero-iteration formula.</p>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
