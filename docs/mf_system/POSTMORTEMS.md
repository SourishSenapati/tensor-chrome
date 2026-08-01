# POSTMORTEMS.md — Incident Postmortems & Root Cause Analyses (RCA)

## Incident & Test Failure Analysis Log

This document records formal root-cause analysis (RCA) investigations for past software failures, test breaks, and unexpected physical simulation behavior.

---

## 1. Incident Records

### Postmortem 001: ES Module Import Mismatch in Test Suites
- **Date**: 2026-07-31
- **Severity**: LOW (Build/Test Environment Failure)
- **Symptom**: `run_master_tests.js` failed on product 04 (`aerotwin`) with `require is not defined in ES module scope`.
- **Root Cause**: `package.json` in `04_aerotwin_plant_designer` specified `"type": "module"`, breaking synchronous CommonJS `require()` calls in the runner.
- **Resolution**: Converted master test runner to dynamic async `import()` using Node `pathToFileURL`, supporting both CommonJS and ES Modules seamlessly.
- **Prevention**: Enforced async dynamic imports across all runner scripts.

---

### Postmortem 002: PID Thermal Cooling Oscillation Non-Convergence
- **Date**: 2026-07-31
- **Severity**: MEDIUM (Simulation Inaccuracy)
- **Symptom**: `ReactorModel.tick(0)` failed to cool reactor temperature predictably during unit testing.
- **Root Cause**: Constructor argument mismatch (`new ReactorModel(225.0)` instead of `{ initialTemp: 225.0 }`), leading to uninitialized configuration parameters and unsuppressed Gaussian sensor noise.
- **Resolution**: Updated `engine.test.js` to pass explicit configuration objects and set `noiseSigma = 0` during deterministic physics testing.
- **Prevention**: Enforced strict input parameter schema validation across all solver classes.
