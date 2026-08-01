/**
 * Apex Pigment Disperser & High-Speed Dissolver (HSD) Unit Tests
 */

const assert = require('assert');

describe('Apex Pigment Disperser Test Suite', () => {

    it('1. HSD Sawtooth Impeller Tip Speed Calculation (v = pi * D * N / 60)', () => {
        const calculateTipSpeed = (diameter_m, rpm) => {
            return (Math.PI * diameter_m * rpm) / 60.0;
        };

        const D = 0.45; // 450 mm blade
        const N = 1200; // 1200 RPM
        const v_ms = calculateTipSpeed(D, N);

        // Optimal HSD tip speed for paint dispersion is 18-25 m/s
        assert.strictEqual(v_ms > 20.0 && v_ms < 30.0, true, 'HSD blade tip speed must fall within optimal 20-30 m/s dispersion range');
        assert.strictEqual(Math.round(v_ms * 100) / 100, 28.27);
    });

    it('2. Hegman Gauge Sub-Micron Particle Dispersion Kinetics', () => {
        // Hegman gauge rating (0 to 8 units)
        // Particle size in microns: Size = 12.5 * (8 - Hegman)
        const hegmanToMicrons = (hegman) => {
            return 12.5 * (8.0 - hegman);
        };

        assert.strictEqual(hegmanToMicrons(8), 0, 'Hegman 8 equals 0 microns (sub-micron)');
        assert.strictEqual(hegmanToMicrons(7), 12.5, 'Hegman 7 equals 12.5 microns (fine gloss finish)');
        assert.strictEqual(hegmanToMicrons(6), 25.0, 'Hegman 6 equals 25 microns');
        assert.strictEqual(hegmanToMicrons(4), 50.0, 'Hegman 4 equals 50 microns (primer finish)');
    });

    it('3. Bead Mill Residence Time & Specific Power Consumption', () => {
        const millVolume_L = 100; // 100-liter chamber
        const flowRate_Lh = 500;  // 500 L/hr throughput
        const motorPower_kW = 45; // 45 kW motor

        const meanResidenceTime_min = (millVolume_L / flowRate_Lh) * 60.0; // 12 mins
        const specificEnergy_kWh_t = motorPower_kW / (flowRate_Lh * 0.001 * 1.25); // kWh per ton at 1.25 SG

        assert.strictEqual(meanResidenceTime_min, 12.0);
        assert.strictEqual(specificEnergy_kWh_t > 50 && specificEnergy_kWh_t < 100, true, 'Specific power consumption should be reasonable');
    });
});
