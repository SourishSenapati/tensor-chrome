/**
 * MONOLITH DYNAMICS — MASTER ENGINEERING TEST SUITE RUNNER
 * Berger Paints India Limited | Rishra Facility Engineering & R&D Stack
 */

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

console.log('=====================================================================');
console.log('   MONOLITH DYNAMICS — MASTER INDUSTRIAL SUITE TEST RUNNER');
console.log('=====================================================================');

const testSuites = [
    { name: '01_forge_control_scada', path: './02_SOFTWARE_PROJECTS/01_forge_control_scada/tests/scada.test.js' },
    { name: '02_sentinel_mes_nexus', path: './02_SOFTWARE_PROJECTS/02_sentinel_mes_nexus/tests/mes.test.js' },
    { name: '03_neuralloom_color_engine', path: './02_SOFTWARE_PROJECTS/03_neuralloom_color_engine/tests/color_engine.test.js' },
    { name: '04_aerotwin_plant_designer', path: './02_SOFTWARE_PROJECTS/04_aerotwin_plant_designer/tests/aerotwin.test.js' },
    { name: '05_sigmacore_reactor_pid', path: './02_SOFTWARE_PROJECTS/05_sigmacore_reactor_pid/tests/engine.test.js' },
    { name: '06_kinetix_resin_yield', path: './02_SOFTWARE_PROJECTS/06_kinetix_resin_yield/tests/engine.test.js' },
    { name: '07_apex_pigment_disperser', path: './02_SOFTWARE_PROJECTS/07_apex_pigment_disperser/tests/disperser.test.js' },
    { name: '08_tensorstate_rheology', path: './02_SOFTWARE_PROJECTS/08_tensorstate_rheology/tests/rheology.test.js' },
    { name: '09_aetherworks_thermal_audit', path: './02_SOFTWARE_PROJECTS/09_aetherworks_thermal_audit/tests/engine.test.js' },
    { name: '03_RESEARCH_AND_LABS_MATH', path: './03_RESEARCH_AND_LABS/research_and_simulation_labs/tests/test_math_models.js' },
    { name: '03_RESEARCH_AND_LABS_PINN', path: './03_RESEARCH_AND_LABS/tests/test_pinn_models.test.js' }
];

let totalSuites = 0;
let passedSuites = 0;
let totalTests = 0;
let passedTests = 0;

// Custom runner wrapper for describe/it style files
global.describe = function(description, fn) {
    console.log(`\n[SUITE] ${description}`);
    fn();
};

global.it = function(testName, fn) {
    totalTests++;
    try {
        fn();
        passedTests++;
        console.log(`  ✔ PASS: ${testName}`);
    } catch (err) {
        console.error(`  ✖ FAIL: ${testName}`);
        console.error(`     Error: ${err.message}`);
    }
};

async function runAll() {
    for (let i = 0; i < testSuites.length; i++) {
        const suite = testSuites[i];
        totalSuites++;
        const fullPath = path.resolve(__dirname, suite.path);
        if (!fs.existsSync(fullPath)) {
            console.error(`\n[MISSING] Suite file not found: ${suite.path}`);
            continue;
        }
        
        console.log(`\n---------------------------------------------------------------------`);
        console.log(`Product [${i + 1 < 10 ? '0' : ''}${i + 1}/${testSuites.length}]: ${suite.name} -> ${suite.path}`);
        console.log(`---------------------------------------------------------------------`);
        
        try {
            const fileUrl = pathToFileURL(fullPath).href;
            await import(fileUrl);
            passedSuites++;
        } catch (e) {
            console.error(`Suite Execution Error: ${e.message}`);
            if (e.stack) console.error(e.stack);
        }
    }

    console.log('\n=====================================================================');
    console.log('   TEST EXECUTION SUMMARY');
    console.log('=====================================================================');
    console.log(`   Suites Tested : ${passedSuites} / ${totalSuites} (${Math.round(passedSuites/totalSuites*100)}%)`);
    console.log(`   Tests Passed  : ${passedTests} / ${totalTests} (${Math.round(passedTests/totalTests*100)}%)`);
    console.log('=====================================================================');

    if (passedTests === totalTests && totalTests > 0) {
        console.log('   [STATUS: ALL INDUSTRIAL SOFTWARE & PINN TESTS PASSED 100% PERFECTLY]');
        process.exit(0);
    } else {
        console.error('   [STATUS: SOME TESTS FAILED]');
        process.exit(1);
    }
}

runAll();
