import DiagnosticEngine from './engine.js';

class App {
    constructor() {
        this.cacheDOM();
        this.bindEvents();
        this.loadState();
        this.calculateYield();
    }

    cacheDOM() {
        this.polyolTypeEl  = document.getElementById('polyol-type');
        this.polyolMassEl  = document.getElementById('polyol-mass');
        this.acidTypeEl    = document.getElementById('acid-type');
        this.acidMassEl    = document.getElementById('acid-mass');
        this.faTypeEl      = document.getElementById('fa-type');
        this.faMassEl      = document.getElementById('fa-mass');
        this.actualYieldEl = document.getElementById('actual-yield');
        this.calcBtn       = document.getElementById('run-btn');

        this.theoYieldEl   = document.getElementById('theo-yield');
        this.theoWaterEl   = document.getElementById('theo-water');
        this.lossEl        = document.getElementById('yield-loss');
        this.pConvEl       = document.getElementById('p-conv');
        this.xnEl          = document.getElementById('xn');
        this.pGelEl        = document.getElementById('p-gel');
        this.oilLengthEl   = document.getElementById('oil-length');
        this.acidValueEl   = document.getElementById('acid-value');

        this.diagBox     = document.getElementById('diagnostic-box');
        this.diagTitle   = document.getElementById('diag-title');
        this.diagContent = document.getElementById('diag-content');

        this.exportBtn = document.createElement('button');
        this.exportBtn.className = 'btn btn-glass';
        this.exportBtn.style.cssText = 'margin-top: var(--space-4); width: 100%;';
        this.exportBtn.textContent = 'Export Diagnostic to CSV';
        this.diagBox.parentNode.appendChild(this.exportBtn);
    }

    bindEvents() {
        this.calcBtn.addEventListener('click', () => this.calculateYield());
        this.exportBtn.addEventListener('click', () => this.exportCSV());

        [this.polyolMassEl, this.acidMassEl, this.faMassEl, this.actualYieldEl].forEach(el => {
            el.addEventListener('keypress', (e) => { if (e.key === 'Enter') this.calculateYield(); });
        });
    }

    loadState() {
        try {
            const s = JSON.parse(localStorage.getItem('sc_resin_state') || '{}');
            if (s.polyolMass)  this.polyolMassEl.value  = s.polyolMass;
            if (s.acidMass)    this.acidMassEl.value     = s.acidMass;
            if (s.faMass)      this.faMassEl.value       = s.faMass;
            if (s.actualYield) this.actualYieldEl.value  = s.actualYield;
        } catch(e) {}
    }

    saveState(polyolMass, acidMass, faMass, actualYield) {
        localStorage.setItem('sc_resin_state', JSON.stringify({ polyolMass, acidMass, faMass, actualYield }));
    }

    calculateYield() {
        // Parse polyol type: "MW,f" encoded in select value
        const [polyolMW, polyolF]  = this.polyolTypeEl.value.split(',').map(Number);
        const [acidMW,   acidF]    = this.acidTypeEl.value.split(',').map(Number);
        const faMW                 = parseFloat(this.faTypeEl.value);

        const polyolMass  = parseFloat(this.polyolMassEl.value);
        const acidMass    = parseFloat(this.acidMassEl.value);
        const faMass      = parseFloat(this.faMassEl.value);
        const actualYield = parseFloat(this.actualYieldEl.value);

        if ([polyolMass, acidMass, faMass, actualYield].some(isNaN)) return;

        this.saveState(polyolMass, acidMass, faMass, actualYield);

        const result = DiagnosticEngine.calculate({
            polyolMass,
            polyolFunctionality: polyolF,
            acidMass,
            acidFunctionality: acidF,
            fattyAcidMass: faMass,
            polyolMW,
            acidMW,
            actualYield
        });

        // Display results
        this.theoYieldEl.textContent  = `${result.theoreticalYield.toLocaleString()} kg`;
        this.theoWaterEl.textContent  = `${result.theoreticalWater_kg.toLocaleString()} kg`;
        this.lossEl.textContent       = `${result.loss.toLocaleString()} kg`;
        this.pConvEl.textContent      = `${result.p_conversion}%`;
        this.xnEl.textContent         = result.Xn;
        this.pGelEl.textContent       = result.p_gel === '99.0' ? 'No gelation (linear)' : `${result.p_gel}%`;
        this.oilLengthEl.textContent  = `${result.oilLength}% (${result.oilType}-oil)`;
        this.acidValueEl.textContent  = `${result.acidValue} mg KOH/g`;

        this.lastResult = { ...result, polyolMass, acidMass, faMass, actualYield };

        // Diagnostic message
        this.diagBox.style.display = 'block';
        this.diagContent.innerHTML = '';

        if (result.severity === 'OPTIMIZED') {
            this.diagTitle.textContent = 'Mass Balance: Optimized';
            this.diagTitle.style.color = 'var(--text-primary)';
            this.diagContent.textContent = `Yield closely matches theoretical mass balance. Xn = ${result.Xn} indicates ${result.Xn > 20 ? 'high' : 'moderate'} molecular weight. Acid Value of ${result.acidValue} mg KOH/g is within typical finish range.`;

        } else if (result.severity === 'MINOR') {
            this.diagTitle.textContent = 'Minor Mass Discrepancy';
            this.diagTitle.style.color = 'var(--text-primary)';
            this.diagContent.innerHTML = `
                <p>Loss of ${result.loss} kg (&lt;1% of theoretical yield). Possible causes:</p>
                <ul style="margin-top:8px;padding-left:16px;">
                    <li>Minor moisture variation in raw materials</li>
                    <li>Small residue in transfer lines or filter press</li>
                </ul>`;

        } else if (result.severity === 'CRITICAL') {
            this.diagBox.className = 'alert alert-danger';
            this.diagTitle.textContent = 'SEVERE YIELD LOSS DETECTED';
            this.diagContent.innerHTML = `
                <p>Loss of ${result.loss} kg (&gt;1% of charge) indicates critical material escape.</p>
                <p style="font-weight:500;margin-top:8px;">Probable Root Cause: Glycol Vaporization Loss</p>
                <ul style="margin-top:8px;padding-left:16px;">
                    <li>Damaged fractionating column packing allowing NPG/TMP into condenser stream</li>
                    <li>Effect: Arrested polymerization — high Acid Value, low molecular weight (Xn = ${result.Xn})</li>
                </ul>`;
        }
    }

    exportCSV() {
        if (!this.lastResult) return;
        const r = this.lastResult;
        const csv = [
            `Timestamp,${new Date().toISOString()}`,
            `Polyol Mass (kg),${r.polyolMass}`,
            `Acid/Anhydride Mass (kg),${r.acidMass}`,
            `Fatty Acid Mass (kg),${r.faMass}`,
            `Actual Yield (kg),${r.actualYield}`,
            `Theoretical Yield (kg),${r.theoreticalYield}`,
            `Water of Condensation (kg),${r.theoreticalWater_kg}`,
            `Yield Loss (kg),${r.loss}`,
            `Estimated Conversion p (%),${r.p_conversion}`,
            `Degree of Polymerization Xn,${r.Xn}`,
            `Gel Point Conversion (%),${r.p_gel}`,
            `Oil Length (%),${r.oilLength}`,
            `Oil Type,${r.oilType}`,
            `Acid Value (mg KOH/g),${r.acidValue}`,
            `Severity,${r.severity}`,
        ].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `resin_yield_diagnostic_${Date.now()}.csv`;
        a.click();
    }
}

document.addEventListener('DOMContentLoaded', () => new App());
