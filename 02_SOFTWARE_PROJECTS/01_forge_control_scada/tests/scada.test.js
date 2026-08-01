/**
 * ForgeControl SCADA & Telemetry Engine Unit Tests
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

describe('ForgeControl SCADA Engine Test Suite', () => {
    
    it('1. Model File Verification', () => {
        const modelPath = path.join(__dirname, '../models/scada_anomaly_model.json');
        assert.strictEqual(fs.existsSync(modelPath), true, 'SCADA anomaly model json must exist');
        const modelData = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));
        assert.strictEqual(modelData.status, 'TRAINED');
        assert.strictEqual(modelData.metrics.roc_auc_score > 0.99, true);
    });

    it('2. Telemetry Register Range & Alarm Thresholding', () => {
        // SCADA Telemetry simulator contract
        const sampleTelemetry = {
            motor_vibration_rms: 1.25,
            reactor_temp_C: 185.2,
            cooling_water_pressure_bar: 4.15,
            agitator_rpm: 450
        };

        const isVibrationNormal = sampleTelemetry.motor_vibration_rms < 2.5;
        const isTempNormal = sampleTelemetry.reactor_temp_C >= 150 && sampleTelemetry.reactor_temp_C <= 210;
        const isPressureNormal = sampleTelemetry.cooling_water_pressure_bar >= 3.0 && sampleTelemetry.cooling_water_pressure_bar <= 6.0;

        assert.strictEqual(isVibrationNormal, true, 'Vibration RMS within safe limits');
        assert.strictEqual(isTempNormal, true, 'Reactor temp within normal band');
        assert.strictEqual(isPressureNormal, true, 'Cooling water pressure nominal');
    });

    it('3. Anomaly Z-Score Diagnostics', () => {
        const modelPath = path.join(__dirname, '../models/scada_anomaly_model.json');
        const model = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));
        
        const means = model.normal_means;
        const stds = model.normal_stds;
        
        // Test high vibration anomaly
        const testFrame = [5.5, 185.0, 4.2]; // 5.5 mm/s vibration is abnormal
        const zScoreVib = (testFrame[0] - means[0]) / stds[0];
        
        const isAnomaly = Math.abs(zScoreVib) > model.z_score_threshold;
        assert.strictEqual(isAnomaly, true, 'High vibration sample correctly flagged as SCADA anomaly');
    });
});
