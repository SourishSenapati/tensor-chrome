import assert from 'assert';
import ThermoEngine from '../js/engine.js';

console.log('--- RUNNING RSO-001 TESTS: THERMO ENGINE ---');

try {
    // Test Steam Pressure at 100C (Should be ~1 bar / atmospheric)
    const p100 = ThermoEngine.getSteamPressureBar(100);
    assert(p100 > 0.9 && p100 < 1.1, `Expected ~1 bar at 100C, got ${p100}`);
    console.log('PASS: Steam pressure at 100C is atmospheric.');

    // Test Steam Pressure at 220C (Should be ~23 bar)
    const p220 = ThermoEngine.getSteamPressureBar(220);
    assert(p220 > 22 && p220 < 24, `Expected ~23 bar at 220C, got ${p220}`);
    console.log('PASS: Steam pressure at 220C is extremely high (dangerous).');

    // Test Thermic Fluid Pressure (Dowtherm A at 220C is ~6.48 bar)
    const tf220 = ThermoEngine.getThermicFluidPressureBar(220);
    assert(tf220 > 5.0 && tf220 < 8.0, `Expected ~6.48 bar for thermic fluid at 220C, got ${tf220}`);
    console.log('PASS: Thermic fluid remains near-atmospheric relative to steam at operating temp.');

    // High Temp Thermic Fluid at 290C (~18.9 bar)
    const tf290 = ThermoEngine.getThermicFluidPressureBar(290);
    assert(tf290 > 15.0 && tf290 < 25.0, `Expected ~18.9 bar for thermic fluid at 290C, got ${tf290}`);
    console.log('PASS: Thermic fluid scales correctly at limit temps.');

    console.log('--- ALL TESTS PASSED. ENGINE IS ROBUST. ---');
} catch (error) {
    console.error('FAIL: Test assertion failed.');
    console.error(error.message);
    process.exit(1);
}
