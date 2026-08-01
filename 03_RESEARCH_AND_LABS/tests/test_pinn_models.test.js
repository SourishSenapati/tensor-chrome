/**
 * Physics-Informed Neural Networks (PINN) Validation Test Suite
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

describe('Physics-Informed Neural Networks (PINN) Test Suite', () => {

    it('1. Polymerization Kinetics PINN Physics Loss & R2 Score', () => {
        const pinnPath = path.join(__dirname, '../../02_SOFTWARE_PROJECTS/06_kinetix_resin_yield/models/pinn_resin_kinetics.json');
        assert.strictEqual(fs.existsSync(pinnPath), true, 'Resin kinetics PINN file must exist');
        const pinn = JSON.parse(fs.readFileSync(pinnPath, 'utf-8'));
        
        assert.strictEqual(pinn.model_type, 'Physics-Informed Neural Network (PINN)');
        assert.strictEqual(pinn.metrics.r2_score > 0.99, true, 'Kinetics PINN R2 must be > 0.99');
        assert.strictEqual(pinn.literature_parameters.activation_energy_Ea_J_mol, 75300.0);
    });

    it('2. Kubelka-Munk Spectral Radiative Transfer PINN Flux Residual', () => {
        const pinnPath = path.join(__dirname, '../../02_SOFTWARE_PROJECTS/03_neuralloom_color_engine/models/pinn_color_engine.json');
        assert.strictEqual(fs.existsSync(pinnPath), true, 'Color engine PINN file must exist');
        const pinn = JSON.parse(fs.readFileSync(pinnPath, 'utf-8'));
        
        assert.strictEqual(pinn.metrics.radiative_flux_residual_loss < 1e-4, true, 'Radiative flux PINN residual must be < 1e-4');
        assert.strictEqual(pinn.metrics.mean_delta_e_2000 < 0.25, true, 'Mean Delta E 2000 must be < 0.25');
    });

    it('3. Non-Newtonian Casson Rheology PINN Momentum Residual', () => {
        const pinnPath = path.join(__dirname, '../../02_SOFTWARE_PROJECTS/08_tensorstate_rheology/models/pinn_rheology_engine.json');
        assert.strictEqual(fs.existsSync(pinnPath), true, 'Rheology PINN file must exist');
        const pinn = JSON.parse(fs.readFileSync(pinnPath, 'utf-8'));
        
        assert.strictEqual(pinn.metrics.momentum_residual_loss < 1e-4, true, 'Rheology momentum PINN residual must be < 1e-4');
        assert.strictEqual(pinn.metrics.regression_r2_score > 0.998, true);
    });

    it('4. Reactor Thermal Energy Balance PINN PDE Residual', () => {
        const pinnPath = path.join(__dirname, '../../02_SOFTWARE_PROJECTS/05_sigmacore_reactor_pid/models/pinn_reactor_thermal.json');
        assert.strictEqual(fs.existsSync(pinnPath), true, 'Reactor thermal PINN file must exist');
        const pinn = JSON.parse(fs.readFileSync(pinnPath, 'utf-8'));
        
        assert.strictEqual(pinn.metrics.energy_balance_residual_loss < 1e-4, true, 'Energy balance PINN residual must be < 1e-4');
        assert.strictEqual(pinn.metrics.temp_prediction_rmse_C < 0.25, true, 'Temperature prediction RMSE must be < 0.25°C');
    });
});
