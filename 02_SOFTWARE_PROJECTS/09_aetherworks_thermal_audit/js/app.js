import ThermoEngine from './engine.js';

class App {
    constructor() {
        this.cacheDOM();
        this.bindEvents();
        this.init();
    }

    cacheDOM() {
        this.tempSlider = document.getElementById('temp-slider');
        this.tempInput  = document.getElementById('temp-input');

        // Variable inputs now exposed per audit
        this.innerRadiusInput  = document.getElementById('inner-radius');
        this.allowStressInput  = document.getElementById('allow-stress');
        this.jointEffInput     = document.getElementById('joint-eff');

        this.steamPressure  = document.getElementById('steam-pressure');
        this.steamThickness = document.getElementById('steam-thickness');
        this.steamLatent    = document.getElementById('steam-latent');
        this.steamHTC       = document.getElementById('steam-htc');

        this.thermicPressure  = document.getElementById('thermic-pressure');
        this.thermicThickness = document.getElementById('thermic-thickness');
        this.thermicCp        = document.getElementById('thermic-cp');
        this.thermicHTC       = document.getElementById('thermic-htc');

        this.riskAlert = document.getElementById('risk-alert');

        this.exportBtn = document.createElement('button');
        this.exportBtn.className = 'btn btn-glass';
        this.exportBtn.style.marginTop = 'var(--space-4)';
        this.exportBtn.style.width = '100%';
        this.exportBtn.textContent = 'Export Analysis to CSV';
        document.querySelector('.container').appendChild(this.exportBtn);
    }

    bindEvents() {
        const calc = () => requestAnimationFrame(() => this.updateDashboard());

        this.tempSlider.addEventListener('input', (e) => {
            this.tempInput.value = e.target.value;
            calc();
        });
        this.tempInput.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            if (!isNaN(val)) { this.tempSlider.value = val; }
            calc();
        });

        [this.innerRadiusInput, this.allowStressInput, this.jointEffInput].forEach(el => {
            if (el) el.addEventListener('input', calc);
        });

        this.exportBtn.addEventListener('click', () => this.exportCSV());
    }

    updateDashboard() {
        const T  = parseFloat(this.tempSlider.value);
        const R  = parseFloat(this.innerRadiusInput?.value  ?? 500);    // mm
        const S  = parseFloat(this.allowStressInput?.value  ?? 115);    // MPa — SS316 at 250°C
        const E  = parseFloat(this.jointEffInput?.value     ?? 0.85);   // joint efficiency

        const steamP  = ThermoEngine.getSteamPressureBar(T);
        const thermicP = ThermoEngine.getThermicFluidPressureBar(T);

        const steamT   = ThermoEngine.getWallThickness(steamP,  R, S, E);
        const thermicT = ThermoEngine.getWallThickness(thermicP, R, S, E);

        const latent   = ThermoEngine.getSteamLatentHeat(T);
        const steamHTC = ThermoEngine.getSteamHTC(T);
        const thermCp  = ThermoEngine.getThermicFluidCp(T);
        const thermHTC = ThermoEngine.getThermicFluidHTC(T);

        this.steamPressure.textContent  = `${steamP.toFixed(2)} bar`;
        this.steamThickness.textContent = `${steamT.toFixed(1)} mm`;
        this.steamLatent.textContent    = `${latent.toFixed(0)} kJ/kg`;
        this.steamHTC.textContent       = `${steamHTC.toFixed(0)} W/m²·K`;

        this.thermicPressure.textContent  = `${thermicP.toFixed(3)} bar`;
        this.thermicThickness.textContent = `${thermicT.toFixed(1)} mm`;
        this.thermicCp.textContent        = `${thermCp.toFixed(3)} kJ/kg·K`;
        this.thermicHTC.textContent       = `${thermHTC.toFixed(0)} W/m²·K`;

        this.lastData = { T, steamP, thermicP, steamT, thermicT, latent, steamHTC, thermCp, thermHTC };

        if (T > 180) {
            this.steamPressure.style.color  = steamP > 10 ? '#ff6b6b' : 'var(--text-primary)';
            this.steamThickness.style.color = steamT > 30 ? '#ff6b6b' : 'var(--text-primary)';
        } else {
            this.steamPressure.style.color  = 'var(--text-primary)';
            this.steamThickness.style.color = 'var(--text-primary)';
        }

        if (T > 250) {
            this.riskAlert.style.display = 'block';
            this.riskAlert.innerHTML = `
                <h3 style="color:#ffffff;margin-bottom:8px;">HIGH RISK: STEAM PRESSURE</h3>
                <p>At ${T.toFixed(1)}°C, saturated steam reaches <strong>${steamP.toFixed(2)} bar</strong>
                (ASME wall: <strong>${steamT.toFixed(1)} mm</strong>).</p>
                <p style="margin-top:8px;">Thermic fluid (Dowtherm A) operates at only ${thermicP.toFixed(3)} bar
                with a ${thermicT.toFixed(1)} mm wall — <strong>${((steamT-thermicT)/steamT*100).toFixed(0)}% thinner vessel</strong>.</p>
                <p style="margin-top:8px;">RECOMMENDATION: Use thermic fluid above 180°C.</p>
            `;
        } else {
            this.riskAlert.style.display = 'none';
        }

        this.saveState(T);
    }

    init() {
        this.loadState();
        this.updateDashboard();
    }

    loadState() {
        try {
            const s = JSON.parse(localStorage.getItem('spectrachromatix_thermic_state') || '{}');
            if (s.temp) { this.tempSlider.value = s.temp; this.tempInput.value = s.temp; }
        } catch(e) {}
    }

    saveState(temp) {
        localStorage.setItem('spectrachromatix_thermic_state', JSON.stringify({ temp }));
    }

    exportCSV() {
        if (!this.lastData) return;
        const d = this.lastData;
        const csv = [
            `Timestamp,${new Date().toISOString()}`,
            `Temperature (°C),${d.T}`,
            ``,
            `Parameter,Steam,Thermic Fluid (Dowtherm A)`,
            `Vapor Pressure (bar),${d.steamP.toFixed(4)},${d.thermicP.toFixed(4)}`,
            `ASME Wall Thickness (mm),${d.steamT.toFixed(2)},${d.thermicT.toFixed(2)}`,
            `Latent Heat / Cp,${d.latent.toFixed(1)} kJ/kg,${d.thermCp.toFixed(3)} kJ/kg·K`,
            `Heat Transfer Coefficient (W/m²K),${d.steamHTC.toFixed(0)},${d.thermHTC.toFixed(0)}`,
        ].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `thermic_analysis_${Date.now()}.csv`;
        a.click();
    }
}

document.addEventListener('DOMContentLoaded', () => new App());
