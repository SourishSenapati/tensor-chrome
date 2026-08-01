# TESTING.md — Monolith Dynamics Master Test Strategy

## Test Coverage & Quality Assurance

Monolith Dynamics mandates 100% test passing across unit, integration, and physics bounds validation suites.

---

## 1. Test Suite Matrix (11 Suites / 22 Tests)

| Suite Name | Scope | Location | Result |
|---|---|---|---|
| **SCADA Test Suite** | PLC Telemetry & Alarms | `01_forge_control_scada/tests/scada.test.js` | PASS |
| **MES Test Suite** | Recipe Scaling & eBR | `02_sentinel_mes_nexus/tests/mes.test.js` | PASS |
| **Color Engine Suite** | Kubelka-Munk $\Delta E$ | `03_neuralloom_color_engine/tests/color_engine.test.js` | PASS |
| **AeroTwin Suite** | Thermodynamics & Pressure | `04_aerotwin_plant_designer/tests/aerotwin.test.js` | PASS |
| **Reactor PID Suite** | Ziegler-Nichols PID Loop | `05_sigmacore_reactor_pid/tests/engine.test.js` | PASS |
| **Resin Yield Suite** | Carothers & Polycondensation | `06_kinetix_resin_yield/tests/engine.test.js` | PASS |
| **Disperser Suite** | Sawtooth Tip Speed | `07_apex_pigment_disperser/tests/disperser.test.js` | PASS |
| **Rheology Suite** | Casson Yield Stress | `08_tensorstate_rheology/tests/rheology.test.js` | PASS |
| **Thermal Audit Suite** | Steam vs Dowtherm A | `09_aetherworks_thermal_audit/tests/engine.test.js` | PASS |
| **Math Simulation Suite** | Project Titan Models | `03_RESEARCH_AND_LABS/tests/test_math_models.js` | PASS |
| **PINN Validation Suite** | Physics Residual Losses | `03_RESEARCH_AND_LABS/tests/test_pinn_models.test.js` | PASS |

---

## 2. Test Execution Command

```bash
node run_master_tests.js
```
