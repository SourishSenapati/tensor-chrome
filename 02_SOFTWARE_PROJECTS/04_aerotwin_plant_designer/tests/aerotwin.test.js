/**
 * AeroTwin Plant Designer & Thermodynamics Engine Unit Tests
 */

import assert from 'assert';

describe('AeroTwin Plant Designer Test Suite', () => {

    it('1. Antoine Vapor Pressure Equation Solver', () => {
        // Antoine equation: log10(P) = A - (B / (T + C))
        // Water coefficients (P in mmHg, T in °C): A = 8.07131, B = 1730.63, C = 233.426
        const antoineWaterPvap = (tempC) => {
            const A = 8.07131, B = 1730.63, C = 233.426;
            const log10P = A - (B / (tempC + C));
            return Math.pow(10, log10P); // mmHg
        };

        const pVap100C = antoineWaterPvap(100);
        // At 100°C water vapor pressure is ~760 mmHg (1 atm)
        assert.strictEqual(Math.abs(pVap100C - 760.0) < 5.0, true, 'Vapor pressure of water at 100°C must be ~760 mmHg');
    });

    it('2. Pipe Friction Factor & Pressure Drop (Darcy-Weisbach)', () => {
        // Delta P = f * (L/D) * (rho * v^2 / 2)
        const calculatePressureDrop = (f, length_m, diameter_m, density_kgm3, velocity_ms) => {
            return f * (length_m / diameter_m) * (density_kgm3 * Math.pow(velocity_ms, 2) / 2.0);
        };

        const f = 0.02; // Friction factor
        const L = 50.0; // 50m pipe length
        const D = 0.1;  // 100mm pipe diameter
        const rho = 900; // Paint resin density
        const v = 1.8;  // Flow velocity 1.8 m/s

        const deltaP_Pa = calculatePressureDrop(f, L, D, rho, v);
        const deltaP_bar = deltaP_Pa / 1e5;

        assert.strictEqual(deltaP_bar > 0.1 && deltaP_bar < 0.3, true, 'Pressure drop across 50m resin line should be between 0.1 and 0.3 bar');
    });

    it('3. Reactor Heat Duty Balance (Q = m * Cp * DeltaT + H_rxn)', () => {
        const mass_kg = 5000; // 5,000 kg batch
        const cp_kJ_kgK = 2.1; // Heat capacity of alkyd resin
        const deltaT = 180; // 30°C to 210°C
        const h_rxn_kJ = 150000; // Exothermic heat release

        const SensibleHeat_kJ = mass_kg * cp_kJ_kgK * deltaT;
        const TotalHeat_kJ = SensibleHeat_kJ + h_rxn_kJ;

        assert.strictEqual(SensibleHeat_kJ, 1890000);
        assert.strictEqual(TotalHeat_kJ, 2040000);
    });
});
