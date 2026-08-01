class App {
    constructor() {
        this.cacheDOM();
        this.bindEvents();
        this.initCanvas();
        this.history    = new Array(200).fill(225.0);
        this.latestState = { pv: 225.0, op: 50.0, sp: 225.0, heatDisturbance_W: -2000 };
        this.initWorker();
    }

    cacheDOM() {
        // Telemetry outputs
        this.pvDisplay  = document.getElementById('pv-display');
        this.spDisplay  = document.getElementById('sp-display');
        this.opDisplay  = document.getElementById('op-display');
        this.statusDisplay = document.getElementById('status-display');
        this.pctCool    = document.getElementById('pct-cool');
        this.pctHeat    = document.getElementById('pct-heat');
        this.netHeat    = document.getElementById('net-heat');
        this.distDisp   = document.getElementById('disturbance-display');

        // Config inputs
        this.spInput    = document.getElementById('sp-input');
        this.massInput  = document.getElementById('mass-input');
        this.cpInput    = document.getElementById('cp-input');
        this.uaInput    = document.getElementById('ua-input');
        this.tcoolInput = document.getElementById('tcool-input');
        this.theatInput = document.getElementById('theat-input');
        this.kpInput    = document.getElementById('kp-input');
        this.kiInput    = document.getElementById('ki-input');
        this.kdInput    = document.getElementById('kd-input');

        this.btnApply  = document.getElementById('btn-apply');
        this.btnSteady = document.getElementById('btn-steady');
        this.btnExo    = document.getElementById('btn-exo');
        this.btnDist   = document.getElementById('btn-dist');

        this.canvas = document.getElementById('tempChart');
        this.ctx    = this.canvas.getContext('2d', { alpha: false });

        // CSV export button
        this.exportBtn = document.createElement('button');
        this.exportBtn.className = 'btn btn-glass';
        this.exportBtn.style.cssText = 'margin-top: var(--space-4); width: 100%;';
        this.exportBtn.textContent = 'Export Telemetry to CSV';
        document.querySelector('.container').appendChild(this.exportBtn);
    }

    bindEvents() {
        this.btnApply.addEventListener('click', () => this.applyConfig());
        this.btnSteady.addEventListener('click', () => this.setPhase('steady'));
        this.btnExo.addEventListener('click',   () => this.setPhase('exo'));
        this.btnDist.addEventListener('click',  () => this.setPhase('dist'));
        this.exportBtn.addEventListener('click', () => this.exportCSV());
    }

    initCanvas() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        const dpr  = window.devicePixelRatio || 1;
        this.canvas.width  = rect.width  * dpr;
        this.canvas.height = rect.height * dpr;
        this.ctx.scale(dpr, dpr);
        this.canvasW = rect.width;
        this.canvasH = rect.height;
    }

    initWorker() {
        this.worker = new Worker('./js/engine.worker.js', { type: 'module' });

        this.worker.onmessage = (e) => {
            if (e.data.type === 'STATE_UPDATE') {
                this.latestState = e.data.payload;
                this.history.push(this.latestState.pv);
                this.history.shift();
            }
        };

        this.worker.postMessage({ type: 'INIT' });
        this.worker.postMessage({ type: 'START' });

        requestAnimationFrame(() => this.renderLoop());
    }

    applyConfig() {
        const sp   = parseFloat(this.spInput.value);
        const mass = parseFloat(this.massInput.value);
        const cp   = parseFloat(this.cpInput.value);
        const ua   = parseFloat(this.uaInput.value);
        const tc   = parseFloat(this.tcoolInput.value);
        const th   = parseFloat(this.theatInput.value);
        const kp   = parseFloat(this.kpInput.value);
        const ki   = parseFloat(this.kiInput.value);
        const kd   = parseFloat(this.kdInput.value);

        if ([sp, mass, cp, ua, tc, th, kp, ki, kd].some(isNaN)) return;

        this.worker.postMessage({ type: 'SET_SP', payload: { sp } });
        this.worker.postMessage({ type: 'SET_CONFIG', payload: { mass, cp, jacketUA: ua, jacketTempCool: tc, jacketTempHeat: th } });
        this.worker.postMessage({ type: 'SET_PID', payload: { kp, ki, kd } });

        this.spDisplay.textContent = `${sp.toFixed(1)} °C`;
    }

    setPhase(phase) {
        [this.btnSteady, this.btnExo, this.btnDist].forEach(b => b.className = 'btn btn-glass');

        let disturbance_W = -2000; // -2 kW: small endothermic baseline (polycondensation, solvent evap)

        if (phase === 'steady') {
            this.btnSteady.className = 'btn btn-primary';
        } else if (phase === 'exo') {
            disturbance_W = 50000; // +50 kW: exothermic runaway (e.g., esterification spike)
            this.btnExo.className   = 'btn btn-primary';
        } else if (phase === 'dist') {
            disturbance_W = -20000; // -20 kW: cold feed disturbance
            this.btnDist.className  = 'btn btn-primary';
            setTimeout(() => this.setPhase('steady'), 6000);
        }

        this.worker.postMessage({ type: 'SET_PHASE', payload: { disturbance: disturbance_W } });
    }

    renderLoop() {
        this.updateDOM();
        this.drawChart();
        requestAnimationFrame(() => this.renderLoop());
    }

    updateDOM() {
        const { pv, op, sp, heatDisturbance_W } = this.latestState;

        this.pvDisplay.textContent = `${pv.toFixed(2)} °C`;
        this.opDisplay.textContent = `${op.toFixed(1)} / 100`;

        const dev = Math.abs(sp - pv);
        if (dev > 5) {
            this.statusDisplay.textContent  = 'HIGH ALARM';
            this.statusDisplay.style.color  = '#ff6b6b';
        } else if (dev > 2) {
            this.statusDisplay.textContent  = 'DEVIATION';
            this.statusDisplay.style.color  = '#fbbf24';
        } else {
            this.statusDisplay.textContent  = 'NORMAL';
            this.statusDisplay.style.color  = 'var(--text-primary)';
        }

        const cPct = op < 50 ? (50 - op) * 2 : 0;
        const hPct = op > 50 ? (op - 50) * 2 : 0;
        this.pctCool.textContent = `${cPct.toFixed(0)}%`;
        this.pctHeat.textContent = `${hPct.toFixed(0)}%`;

        if (heatDisturbance_W !== undefined) {
            this.distDisp.textContent = `${(heatDisturbance_W / 1000).toFixed(1)} kW`;
            this.distDisp.style.color = heatDisturbance_W > 10000 ? '#ff6b6b' : 'var(--text-primary)';
        }

        // Net heat flux estimate: Q_jacket at current op
        const UA   = parseFloat(this.uaInput.value) || 8000;
        const Tc   = parseFloat(this.tcoolInput.value) || 20;
        const Th   = parseFloat(this.theatInput.value) || 280;
        const Tj   = Tc + (op / 100) * (Th - Tc);
        const Q_j  = UA * (Tj - pv) / 1000; // kW
        const Q_net = Q_j + (heatDisturbance_W || 0) / 1000;
        this.netHeat.textContent = `${Q_net.toFixed(1)} kW`;
        this.netHeat.style.color = Q_net > 20 ? '#ff6b6b' : Q_net < -20 ? '#60a5fa' : 'var(--text-primary)';
    }

    drawChart() {
        const ctx  = this.ctx;
        const w    = this.canvasW;
        const h    = this.canvasH;
        const sp   = this.latestState.sp;

        ctx.clearRect(0, 0, w, h);

        // SP line
        const spY = h / 2;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.setLineDash([4, 4]);
        ctx.moveTo(0, spY);
        ctx.lineTo(w, spY);
        ctx.stroke();
        ctx.setLineDash([]);

        // PV line
        ctx.beginPath();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth   = 2;
        ctx.lineJoin    = 'round';

        const step = w / (this.history.length - 1);
        for (let i = 0; i < this.history.length; i++) {
            const x    = i * step;
            const diff = this.history[i] - sp;
            const y    = spY - (diff * 5); // 5 px/°C scale
            if (i === 0) ctx.moveTo(x, y);
            else         ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    exportCSV() {
        let csv = `Timestamp,${new Date().toISOString()}\nSetpoint (°C),${this.latestState.sp}\n\nTime (s),PV (°C)\n`;
        const tickInterval = 0.1;
        for (let i = 0; i < this.history.length; i++) {
            csv += `${(-(this.history.length - i) * tickInterval).toFixed(1)},${this.history[i].toFixed(3)}\n`;
        }
        csv += `\nCURRENT STATE\nPV,${this.latestState.pv}\nOP,${this.latestState.op}\nDisturbance (W),${this.latestState.heatDisturbance_W}`;
        const blob = new Blob([csv], { type: 'text/csv' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `reactor_telemetry_${Date.now()}.csv`;
        a.click();
    }
}

document.addEventListener('DOMContentLoaded', () => new App());
