import ViscosityEngine from './engine.js';

class App {
    constructor() {
        this.cacheDOM();
        this.bindEvents();
        this.loadState();
        this.calculate();
    }

    cacheDOM() {
        // Component viscosities at reference temperatures
        this.v1Input  = document.getElementById('v1');
        this.t1RefInput = document.getElementById('t1-ref');  // ref temp for v1
        this.v1b = document.getElementById('v1b');            // second ref point for ASTM D341 fit
        this.t1RefB = document.getElementById('t1-ref-b');

        this.v2Input  = document.getElementById('v2');
        this.t2RefInput = document.getElementById('t2-ref');
        this.v2b = document.getElementById('v2b');
        this.t2RefB = document.getElementById('t2-ref-b');

        this.x1Input  = document.getElementById('x1');
        this.x2Input  = document.getElementById('x2');

        // Blend conditions
        this.blendTempInput  = document.getElementById('blend-temp');
        this.densityInput    = document.getElementById('density');
        this.velocityInput   = document.getElementById('velocity');
        this.diameterInput   = document.getElementById('pipe-diam');
        this.pipeLenInput    = document.getElementById('pipe-len');

        this.calcBtn   = document.getElementById('run-btn');
        this.vmixEl    = document.getElementById('v-mix');
        this.dynViscEl = document.getElementById('dyn-visc');
        this.reEl      = document.getElementById('re-num');
        this.regimeEl  = document.getElementById('flow-regime');
        this.dpEl      = document.getElementById('pressure-drop');

        this.diagBox     = document.getElementById('diagnostic-box');
        this.diagTitle   = document.getElementById('diag-title');
        this.diagContent = document.getElementById('diag-content');

        this.exportBtn = document.createElement('button');
        this.exportBtn.className = 'btn btn-glass';
        this.exportBtn.style.cssText = 'margin-top: var(--space-4); width: 100%;';
        this.exportBtn.textContent = 'Export Analysis to CSV';
        this.diagBox.parentNode.appendChild(this.exportBtn);
    }

    bindEvents() {
        this.calcBtn.addEventListener('click', () => this.calculate());
        this.x1Input.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            if (!isNaN(val)) this.x2Input.value = (100 - val).toFixed(1);
        });
        this.exportBtn.addEventListener('click', () => this.exportCSV());
    }

    loadState() {
        try {
            const s = JSON.parse(localStorage.getItem('sc_viscosity_state') || '{}');
            ['v1','t1-ref','v1b','t1-ref-b','v2','t2-ref','v2b','t2-ref-b','x1','x2',
             'blend-temp','density','velocity','pipe-diam','pipe-len'].forEach(id => {
                if (s[id] !== undefined) {
                    const el = document.getElementById(id);
                    if (el) el.value = s[id];
                }
            });
        } catch(e) {}
    }

    saveState() {
        const ids = ['v1','t1-ref','v1b','t1-ref-b','v2','t2-ref','v2b','t2-ref-b','x1','x2',
                     'blend-temp','density','velocity','pipe-diam','pipe-len'];
        const s = {};
        ids.forEach(id => { const el = document.getElementById(id); if (el) s[id] = el.value; });
        localStorage.setItem('sc_viscosity_state', JSON.stringify(s));
    }

    calculate() {
        // Read inputs
        const v1_T1  = parseFloat(this.v1Input.value);
        const T1_C   = parseFloat(this.t1RefInput.value);
        const v1_T2  = parseFloat(this.v1b.value);
        const T1b_C  = parseFloat(this.t1RefB.value);

        const v2_T1  = parseFloat(this.v2Input.value);
        const T2_C   = parseFloat(this.t2RefInput.value);
        const v2_T2  = parseFloat(this.v2b.value);
        const T2b_C  = parseFloat(this.t2RefB.value);

        const x1     = parseFloat(this.x1Input.value) / 100;
        const x2     = parseFloat(this.x2Input.value) / 100;

        const T_blend = parseFloat(this.blendTempInput.value);
        const rho     = parseFloat(this.densityInput.value);
        const u       = parseFloat(this.velocityInput.value);
        const D_mm    = parseFloat(this.diameterInput.value);
        const L_m     = parseFloat(this.pipeLenInput.value);
        const D_m     = D_mm / 1000;

        if ([v1_T1,T1_C,v1_T2,T1b_C,v2_T1,T2_C,v2_T2,T2b_C].some(isNaN)) return;

        this.saveState();

        // Fit ASTM D341 Walther constants for each component from two reference points
        const T_K_blend = T_blend + 273.15;
        const coeff1 = ViscosityEngine.fitWaltherConstants(v1_T1, T1_C + 273.15, v1_T2, T1b_C + 273.15);
        const coeff2 = ViscosityEngine.fitWaltherConstants(v2_T1, T2_C + 273.15, v2_T2, T2b_C + 273.15);

        // Predict each component's viscosity at blend temperature
        const v1_blend = ViscosityEngine.predictAtTemp(coeff1, T_K_blend);
        const v2_blend = ViscosityEngine.predictAtTemp(coeff2, T_K_blend);

        // ASTM D7152 blend viscosity
        const vmix = ViscosityEngine.calculateBlend(v1_blend, x1, v2_blend, x2);
        const mu   = ViscosityEngine.dynamicViscosity(vmix, rho);
        const Re   = ViscosityEngine.reynoldsNumber(rho, u, D_m, mu);
        const dP   = ViscosityEngine.pressureDrop(rho, u, D_m, L_m, Re) / 1000; // kPa
        const regime = ViscosityEngine.flowRegime(Re);

        this.vmixEl.textContent    = vmix.toFixed(2);
        this.dynViscEl.textContent = (mu * 1000).toFixed(3) + ' mPa·s';
        this.reEl.textContent      = Re.toFixed(0);
        this.regimeEl.textContent  = regime;
        this.dpEl.textContent      = dP.toFixed(2) + ' kPa';

        this.lastResult = { v1_blend, v2_blend, vmix, mu, Re, regime, dP, T_blend };

        // Diagnostics
        this.diagBox.style.display = 'block';
        if (vmix > 1000) {
            this.diagBox.className = 'alert alert-danger';
            this.diagTitle.textContent = 'VISCOSITY TOO HIGH FOR SPRAY APPLICATION';
            this.diagContent.textContent = `At ${T_blend}°C, the blend viscosity (${vmix.toFixed(1)} cSt) exceeds the limit for HVLP spray atomisation (~1000 cSt). Increase solvent fraction or raise application temperature.`;
        } else if (vmix < 10) {
            this.diagBox.className = 'alert alert-danger';
            this.diagTitle.textContent = 'SEVERE SAGGING RISK';
            this.diagContent.textContent = `Viscosity at ${T_blend}°C is extremely low (${vmix.toFixed(1)} cSt). Wet film will sag immediately on vertical surfaces. Reduce solvent or lower temperature.`;
        } else {
            this.diagBox.className = 'alert';
            this.diagBox.style.border = '1px solid var(--glass-border)';
            this.diagTitle.textContent = 'OPTIMAL SPRAY VISCOSITY';
            this.diagContent.textContent = `${vmix.toFixed(1)} cSt at ${T_blend}°C is within the ideal application envelope. Flow regime: ${regime} (Re = ${Re.toFixed(0)}).`;
        }
    }

    exportCSV() {
        if (!this.lastResult) return;
        const d = this.lastResult;
        const csv = [
            `Timestamp,${new Date().toISOString()}`,
            `Blend Temperature (°C),${d.T_blend}`,
            `Component A Viscosity at blend temp (cSt),${d.v1_blend.toFixed(2)}`,
            `Component B Viscosity at blend temp (cSt),${d.v2_blend.toFixed(2)}`,
            `Blend Viscosity - ASTM D7152 (cSt),${d.vmix.toFixed(2)}`,
            `Dynamic Viscosity (mPa·s),${(d.mu * 1000).toFixed(3)}`,
            `Reynolds Number,${d.Re.toFixed(0)}`,
            `Flow Regime,${d.regime}`,
            `Pressure Drop (kPa),${d.dP.toFixed(3)}`,
        ].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `viscosity_blend_${Date.now()}.csv`;
        a.click();
    }
}

document.addEventListener('DOMContentLoaded', () => new App());
