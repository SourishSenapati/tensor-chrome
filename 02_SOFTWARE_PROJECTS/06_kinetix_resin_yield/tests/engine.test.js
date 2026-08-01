import assert from 'assert';
import DiagnosticEngine, { MW } from '../js/engine.js';

console.log('--- OMEGA PROTOCOL: YIELD DIAGNOSTICS TESTS & BENCHMARKS ---');

// UNIT TESTS
try {
    const baseParams = {
        polyolMass: 2500, polyolFunctionality: 2, polyolMW: MW.npg,
        acidMass: 2750, acidFunctionality: 2, acidMW: MW.phthalic_anhydride,
        fattyAcidMass: 4750,
        actualYield: 9331.1
    };

    // 1. Optimized Flow
    const t1 = DiagnosticEngine.calculate(baseParams);
    assert.strictEqual(Math.abs(t1.loss), 0);
    assert.strictEqual(t1.severity, 'OPTIMIZED');

    // 2. Minor Loss
    const t2 = DiagnosticEngine.calculate({ ...baseParams, actualYield: 9100.0 });
    assert.strictEqual(t2.loss > 0, true);
    assert.strictEqual(t2.severity, 'CRITICAL');

    // 3. Oil Length & Acid Value calculation check
    assert.strictEqual(t1.oilType, 'Medium');
    assert.strictEqual(typeof t1.acidValue, 'string');
    
    console.log('PASS: Diagnostic Core Logic');
} catch (e) {
    console.error('FAIL: Unit Tests');
    console.error(e);
    process.exit(1);
}

// MICROBENCHMARK
const iterations = 100000;
console.log(`\nStarting Microbenchmark: ${iterations.toLocaleString()} iterations`);
const start = performance.now();

const benchParams = {
    polyolMass: 2500, polyolFunctionality: 2, polyolMW: MW.npg,
    acidMass: 2750, acidFunctionality: 2, acidMW: MW.phthalic_anhydride,
    fattyAcidMass: 4750, actualYield: 9331.1
};

for(let i=0; i<iterations; i++) {
    DiagnosticEngine.calculate(benchParams);
}

const end = performance.now();
const duration = end - start;
const opsPerSec = Math.floor(iterations / (duration / 1000));

console.log(`Duration: ${duration.toFixed(2)}ms`);
console.log(`Throughput: ${opsPerSec.toLocaleString()} ops/sec`);

if (opsPerSec < 100000) {
    console.warn('WARNING: Engine throughput is low.');
} else {
    console.log('BENCHMARK PASS: Engine compute is heavily optimized for zero-latency UI.');
}

console.log('--- OMEGA VALIDATION COMPLETE ---');
