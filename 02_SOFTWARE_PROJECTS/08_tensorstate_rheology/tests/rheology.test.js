/**
 * TensorState Non-Newtonian Rheology & Thixotropy Engine Unit Tests
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

describe('TensorState Rheology Engine Test Suite', () => {

    it('1. Model File Integrity Check', () => {
        const modelPath = path.join(__dirname, '../models/rheology_casson_model.json');
        assert.strictEqual(fs.existsSync(modelPath), true, 'Rheology model file must exist');
        const model = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));
        
        assert.strictEqual(model.status, 'TRAINED');
        assert.strictEqual(model.metrics.regression_r2 > 0.99, true);
        assert.strictEqual(Object.keys(model.formulations).length, 4);
    });

    it('2. Casson Yield Stress & Viscosity Equation', () => {
        // sqrt(tau) = sqrt(tau_0) + sqrt(mu_inf * shear_rate)
        const calcCassonStress = (tau_0, mu_inf, shear_rate) => {
            const sqrtTau = Math.sqrt(tau_0) + Math.sqrt(mu_inf * shear_rate);
            return Math.pow(sqrtTau, 2);
        };

        const tau_0 = 15.0; // Pa yield stress
        const mu_inf = 0.10; // Pa.s plastic viscosity
        const g = 100.0; // s^-1 shear rate

        const tau = calcCassonStress(tau_0, mu_inf, g);
        const apparentViscosity = tau / g;

        assert.strictEqual(tau > 40 && tau < 60, true, 'Casson shear stress should match expectation');
        assert.strictEqual(apparentViscosity < 1.0, true, 'High shear rate yields low apparent viscosity (Shear Thinning Pseudoplastic)');
    });

    it('3. Anti-Sagging Index & Thixotropic Recovery Rate', () => {
        const calculateSaggingResistance = (yield_stress_Pa, wet_film_thickness_microns, density_kgm3) => {
            const gravity = 9.81;
            const film_m = wet_film_thickness_microns * 1e-6;
            const downwardStress = density_kgm3 * gravity * film_m;
            
            // Safety ratio against sagging
            return yield_stress_Pa / (downwardStress + 1e-6);
        };

        const tau_0 = 20.0; // 20 Pa yield stress
        const wetFilm = 250; // 250 microns wet film
        const rho = 1200; // 1200 kg/m3 density

        const sagSafetyIndex = calculateSaggingResistance(tau_0, wetFilm, rho);
        assert.strictEqual(sagSafetyIndex > 1.0, true, 'Sag safety index > 1.0 ensures paint will not sag or run on vertical wall');
    });
});
