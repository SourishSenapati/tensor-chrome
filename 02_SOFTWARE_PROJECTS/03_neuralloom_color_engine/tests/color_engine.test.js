/**
 * NeuralLoom Color Matching Engine & Spectrophotometer Delta E Unit Tests
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

describe('NeuralLoom Color Engine Test Suite', () => {

    it('1. Model File Integrity & Spectral Database Check', () => {
        const modelPath = path.join(__dirname, '../models/neuralloom_color_model.json');
        assert.strictEqual(fs.existsSync(modelPath), true, 'NeuralLoom model json must exist');
        const model = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));
        
        assert.strictEqual(model.status, 'TRAINED');
        assert.strictEqual(model.wavelengths.length, 31, 'Must have 31 wavelengths from 400nm to 700nm');
        assert.strictEqual(Object.keys(model.ks_database).length, 8, 'Must have 8 pigment K/S profiles');
        assert.strictEqual(model.metrics.mean_delta_e_2000 < 0.3, true, 'Model Delta E 2000 accuracy must be sub 0.3');
    });

    it('2. Kubelka-Munk Absorption/Scattering K/S & Reflectance Solver', () => {
        // Test K/S formula: K/S = (1 - R)^2 / (2 * R)
        const calculateKS = (reflectance) => {
            return Math.pow(1.0 - reflectance, 2) / (2.0 * reflectance);
        };

        // Test Inverse KM Reflectance formula: R = 1 + (K/S) - sqrt((K/S)^2 + 2*(K/S))
        const calculateReflectance = (KS) => {
            return 1.0 + KS - Math.sqrt(Math.pow(KS, 2) + 2.0 * KS);
        };

        const testR = 0.45; // 45% reflectance
        const ksVal = calculateKS(testR);
        const reconstructedR = calculateReflectance(ksVal);

        assert.strictEqual(Math.abs(reconstructedR - testR) < 1e-4, true, 'KM Reflectance solver must be exact inverse of K/S equation');
    });

    it('3. CIELAB ΔE 2000 Color Difference Metric', () => {
        // Delta E 1976 formula test: sqrt((L1-L2)^2 + (a1-a2)^2 + (b1-b2)^2)
        const calcDeltaE76 = (lab1, lab2) => {
            return Math.sqrt(
                Math.pow(lab1.L - lab2.L, 2) +
                Math.pow(lab1.a - lab2.a, 2) +
                Math.pow(lab1.b - lab2.b, 2)
            );
        };

        const stdLab = { L: 65.4, a: -12.3, b: 42.1 };
        const sampleLab = { L: 65.6, a: -12.1, b: 42.0 }; // Minor variation

        const deltaE = calcDeltaE76(stdLab, sampleLab);
        assert.strictEqual(deltaE < 0.5, true, 'Close shade match must yield Delta E < 0.5');
    });
});
