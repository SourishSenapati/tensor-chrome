import DispersionEngine from './engine.js';

class App {
    constructor() {
        this.cacheDOM();
        this.bindEvents();
        this.engine = new DispersionEngine();
        this.lastTime = performance.now();
        this.running = true;
        
        this.loadState();
        requestAnimationFrame((t) => this.loop(t));
    }

    cacheDOM() {
        this.dispersantSlider = document.getElementById('dispersant-slider');
        this.dispersantVal = document.getElementById('dispersant-val');
        
        this.rpmSlider = document.getElementById('rpm-slider');
        this.rpmVal = document.getElementById('rpm-val');
        
        this.coolingToggle = document.getElementById('cooling-toggle');
        
        this.hegmanVal = document.getElementById('hegman-val');
        this.hegmanBar = document.getElementById('hegman-bar');
        
        this.tempVal = document.getElementById('temp-val');
        this.tempBar = document.getElementById('temp-bar');
        
        this.diagBox = document.getElementById('diagnostic-box');
        this.diagTitle = document.getElementById('diag-title');
        this.diagContent = document.getElementById('diag-content');
        
        // Export Button
        this.exportBtn = document.createElement('button');
        this.exportBtn.className = 'btn btn-glass';
        this.exportBtn.style.marginTop = 'var(--space-4)';
        this.exportBtn.style.width = '100%';
        this.exportBtn.textContent = 'Export Telemetry to CSV';
        this.diagBox.parentNode.appendChild(this.exportBtn);
    }

    bindEvents() {
        this.dispersantSlider.addEventListener('input', (e) => {
            this.dispersantVal.textContent = `${parseFloat(e.target.value).toFixed(1)}%`;
        });
        
        this.rpmSlider.addEventListener('input', (e) => {
            this.rpmVal.textContent = `${e.target.value} RPM`;
        });

        this.exportBtn.addEventListener('click', () => this.exportCSV());
    }

    loadState() {
        const saved = localStorage.getItem('spectrachromatix_pigment_state');
        if (saved) {
            const state = JSON.parse(saved);
            if (state.dispersant !== undefined) {
                this.dispersantSlider.value = state.dispersant;
                this.dispersantVal.textContent = `${parseFloat(state.dispersant).toFixed(1)}%`;
            }
            if (state.rpm !== undefined) {
                this.rpmSlider.value = state.rpm;
                this.rpmVal.textContent = `${state.rpm} RPM`;
            }
        }
    }

    saveState() {
        localStorage.setItem('spectrachromatix_pigment_state', JSON.stringify({
            dispersant: this.dispersantSlider.value,
            rpm: this.rpmSlider.value
        }));
    }

    loop(timestamp) {
        if (!this.running) return;

        const dt = (timestamp - this.lastTime) / 1000.0;
        this.lastTime = timestamp;

        // Cap dt to prevent massive jumps if tab is backgrounded
        const clampedDt = Math.min(dt, 0.1);

        const rpm = parseFloat(this.rpmSlider.value);
        const dispersant = parseFloat(this.dispersantSlider.value);
        const cooling = this.coolingToggle.checked;

        const state = this.engine.tick(clampedDt, rpm, dispersant, cooling);
        this.lastState = state;

        this.updateDOM(state, rpm, dispersant);
        this.saveState();

        requestAnimationFrame((t) => this.loop(t));
    }

    updateDOM(state, rpm, dispersant) {
        this.hegmanVal.textContent = state.hegman.toFixed(2);
        this.hegmanBar.style.width = `${(state.hegman / 8.0) * 100}%`;

        this.tempVal.textContent = state.temp.toFixed(1);
        // Temp gauge from 0 to 100
        this.tempBar.style.width = `${Math.min((state.temp / 100.0) * 100, 100)}%`;
        
        // Color coding temperature
        if (state.temp > 60) {
            this.tempBar.style.background = '#ff4444'; // Red
            this.tempVal.style.color = '#ff4444';
        } else {
            this.tempBar.style.background = '#ffffff';
            this.tempVal.style.color = '#ffffff';
        }

        // Diagnostics logic
        this.diagBox.style.display = 'block';

        if (state.temp > 60) {
            this.diagBox.className = 'alert alert-danger';
            this.diagTitle.textContent = 'THERMAL DEGRADATION DETECTED';
            this.diagContent.textContent = 'Batch temperature exceeded 60°C. Resin backbone is degrading. Turn on cooling or reduce RPM immediately.';
        } else if (state.hegman >= 7.5) {
            this.diagBox.className = 'alert';
            this.diagBox.style.border = '1px solid var(--glass-border)';
            this.diagTitle.textContent = 'OPTIMAL DISPERSION ACHIEVED';
            this.diagTitle.style.color = '#ffffff';
            this.diagContent.textContent = 'Target fineness reached without thermal damage. Batch is ready for let-down.';
        } else if (dispersant < 0.8 && state.hegman > 0) {
            this.diagBox.className = 'alert';
            this.diagTitle.textContent = 'AGGLOMERATION WARNING';
            this.diagTitle.style.color = 'var(--text-primary)';
            this.diagContent.textContent = 'Insufficient dispersant. Pigment particles are flocculating. Increase dosage.';
        } else if (rpm < 1000) {
            this.diagBox.className = 'alert';
            this.diagTitle.textContent = 'INSUFFICIENT SHEAR FORCE';
            this.diagTitle.style.color = 'var(--text-primary)';
            this.diagContent.textContent = 'RPM is too low to physically break agglomerates. Increase disperser speed above 1000 RPM.';
        } else {
            this.diagBox.className = 'alert';
            this.diagTitle.textContent = 'MILLING IN PROGRESS';
            this.diagTitle.style.color = 'var(--text-primary)';
            this.diagContent.textContent = 'Mechanical shear is reducing particle size. Monitor temperature closely.';
        }
    }

    exportCSV() {
        if(!this.lastState) return;
        const csv = `Timestamp,RPM,Dispersant (%),Cooling,Hegman Fineness,Batch Temp (C)\n${new Date().toISOString()},${this.rpmSlider.value},${this.dispersantSlider.value},${this.coolingToggle.checked},${this.lastState.hegman.toFixed(2)},${this.lastState.temp.toFixed(1)}`;
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pigment_milling_${Date.now()}.csv`;
        a.click();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
