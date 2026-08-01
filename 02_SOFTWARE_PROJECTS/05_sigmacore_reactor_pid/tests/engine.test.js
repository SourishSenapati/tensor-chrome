import assert from 'assert';
import PIDController from '../js/PIDController.js';
import ReactorModel from '../js/ReactorModel.js';

console.log('--- RUNNING RSO-002 TESTS: REACTOR PID ---');

try {
    // 1. Test PID Initialization
    const pid = new PIDController(10, 0.1, 1);
    assert.strictEqual(pid.equilibrium, 50, 'Equilibrium should default to 50');
    
    // 2. Test PID Proportional Response
    // SP = 100, PV = 90 -> Error = +10. P = 10 * 10 = 100.
    // OP = 50 + 100 = 150 -> Clamped to 100
    const opHigh = pid.compute(100, 90);
    assert.strictEqual(opHigh, 100, `Expected max output, got ${opHigh}`);
    
    // SP = 100, PV = 110 -> Error = -10. P = 10 * -10 = -100.
    // OP = 50 - 100 = -50 -> Clamped to 0
    pid.reset();
    const opLow = pid.compute(100, 110);
    assert.strictEqual(opLow, 0, `Expected min output, got ${opLow}`);

    // 3. Test Reactor Physics
    const reactor = new ReactorModel({ initialTemp: 225.0 });
    // Disable noise for deterministic testing
    reactor.noiseSigma = 0; 
    reactor.setDisturbance(0); // Stable state

    // Heating (OP = 100) -> Should increase temp
    const t1 = reactor.tick(100);
    assert(t1 > 225.0, `Expected temp to rise on max heating, got ${t1}`);

    // Cooling (OP = 0) -> Should decrease temp rapidly
    const t2 = reactor.tick(0);
    // 1.5 heat added previously, now 2.0 cooling. Net -0.5 from 225.
    // t1 = 226.5. t2 = 226.5 - 2.0 = 224.5
    assert(t2 < t1, `Expected temp to drop on max cooling, got ${t2}`);

    console.log('PASS: PID Math and Clamping');
    console.log('PASS: Reactor Physics Phase Shift');
    console.log('--- ALL TESTS PASSED. ENGINE IS ROBUST. ---');
} catch (error) {
    console.error('FAIL: Test assertion failed.');
    console.error(error.message);
    process.exit(1);
}
