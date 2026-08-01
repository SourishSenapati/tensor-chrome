/**
 * Sentinel MES & Material Review Board Batch Dispatcher Unit Tests
 */

const assert = require('assert');

describe('Sentinel MES & Batch Dispatcher Test Suite', () => {

    it('1. Material Balance & Recipe Batch Scaling', () => {
        const baseRecipe = {
            target_batch_kg: 5000,
            components: [
                { id: "RESIN_ALKYD_60", ratio: 0.45 },
                { id: "PIGMENT_TIO2_R902", ratio: 0.25 },
                { id: "SOLVENT_XGL_100", ratio: 0.20 },
                { id: "ADDITIVE_THIXO_B3", ratio: 0.05 },
                { id: "DRIERS_CO_ZR", ratio: 0.05 }
            ]
        };

        const totalRatio = baseRecipe.components.reduce((acc, c) => acc + c.ratio, 0);
        assert.strictEqual(Math.abs(totalRatio - 1.0) < 1e-6, true, 'Base recipe ratio sum must equal 1.0');

        // Scale batch to 12,000 kg
        const targetMass = 12000;
        const scaledComponents = baseRecipe.components.map(c => ({
            id: c.id,
            mass_kg: c.ratio * targetMass
        }));

        const totalScaledMass = scaledComponents.reduce((acc, c) => acc + c.mass_kg, 0);
        assert.strictEqual(totalScaledMass, 12000, 'Scaled batch total mass must exactly match 12,000 kg');
        assert.strictEqual(scaledComponents.find(c => c.id === "RESIN_ALKYD_60").mass_kg, 5400);
    });

    it('2. Material Review Board (MRB) QC Tolerance Checking', () => {
        const checkMRBStatus = (viscosity_KU, density_WPG, delta_E) => {
            const viscOK = viscosity_KU >= 85 && viscosity_KU <= 105;
            const densityOK = density_WPG >= 10.2 && density_WPG <= 11.0;
            const colorOK = delta_E <= 0.8;

            if (viscOK && densityOK && colorOK) return 'APPROVED_DISPATCH';
            if (delta_E > 0.8 && delta_E <= 1.5) return 'REWORK_CORRECTION';
            return 'REJECTED_QUARANTINE';
        };

        assert.strictEqual(checkMRBStatus(95, 10.6, 0.3), 'APPROVED_DISPATCH');
        assert.strictEqual(checkMRBStatus(95, 10.6, 1.1), 'REWORK_CORRECTION');
        assert.strictEqual(checkMRBStatus(115, 10.6, 2.5), 'REJECTED_QUARANTINE');
    });

    it('3. Lot Traceability & Electronic Batch Record (eBR)', () => {
        const ebrRecord = {
            batch_id: "BATCH-2026-0801-RISHRA-04",
            product_code: "LUXOL_GLOSS_WHITE",
            timestamp: new Date().toISOString(),
            steps: [
                { step: 1, name: "Premix Dispensing", operator: "OP-402", status: "COMPLETED" },
                { step: 2, name: "High Shear Dispersion", operator: "OP-402", status: "COMPLETED" },
                { step: 3, name: "Bead Mill Pass 1", operator: "OP-115", status: "COMPLETED" },
                { step: 4, name: "Let-down & Tinting", operator: "OP-115", status: "IN_PROGRESS" }
            ]
        };

        assert.strictEqual(ebrRecord.steps.length, 4);
        assert.strictEqual(ebrRecord.steps[0].status, 'COMPLETED');
    });
});
