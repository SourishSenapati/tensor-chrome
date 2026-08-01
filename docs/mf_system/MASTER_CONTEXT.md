# MASTER_CONTEXT.md — Monolith Dynamics Master System Context

## System Overview & Active State

Monolith Dynamics is an enterprise-grade industrial automation, simulation, and chemical process optimization platform built for Berger Paints India Limited (Rishra Facility). The system combines zero-downtime SCADA telemetry, Manufacturing Execution System (MES) batch management, physics-informed neural networks (PINNs), and high-performance thermodynamic solvers.

---

## 1. System Scope & Repository Layout

- **Master Repository**: `d:\PROJECT\berger paints`
- **01_INTERNSHIP_REPORT/**: Master 240-page, 120-page, and 60-page industrial report DOCX/Markdown documents and 23 chapter source files.
- **02_SOFTWARE_PROJECTS/**: 9 Core Engineering Software Products:
  1. `01_forge_control_scada`: Zero-downtime industrial SCADA engine & PLC telemetry bridge.
  2. `02_sentinel_mes_nexus`: Manufacturing Execution System & Material Review Board (MRB) dispatcher.
  3. `03_neuralloom_color_engine`: Spectrophotometer $\Delta E$ optimization & Kubelka-Munk neural color matching engine.
  4. `04_aerotwin_plant_designer`: Real-time plant topology canvas & equipment spatial twin generator.
  5. `05_sigmacore_reactor_pid`: Alkyd reactor limpet coil heat transfer & Ziegler-Nichols PID simulator.
  6. `06_kinetix_resin_yield`: Polycondensation kinetic solver & alkyd resin acid value reaction predictor.
  7. `07_apex_pigment_disperser`: High-speed sawtooth impeller shear stress & bead mill grind calculator.
  8. `08_tensorstate_rheology`: Non-Newtonian Casson yield stress engine & anti-sagging viscosity blender.
  9. `09_aetherworks_thermal_audit`: Thermopac (Dowtherm A) vs saturated steam heat exchanger energy audit.
- **03_RESEARCH_AND_LABS/**: Deep Physics-Informed Neural Network (PINN) training suite, quality control SPC capability engines, and raw materials formulation databases.
- **04_PITCH_DECKS/**: Interactive executive pitch deck portal with real financial ROI metrics ($4.2M annual net savings, 14.2 months payback period, 5-year ARR forecast).
- **gateway/**: Enterprise routing gateway server with rate limiting, security headers, CORS protection, and API key authentication.

---

## 2. Core Technical Environment

- **Runtime Environments**: Node.js (v18+ / v20+), Python 3.13 / 3.11.
- **AI / ML Frameworks**: PyTorch, NumPy, SciPy autograd solvers.
- **Frontend Stack**: HTML5, Vanilla CSS3 (dark glassmorphism design tokens), React, Three.js / React Three Fiber.
- **Verification Engine**: `run_master_tests.js` (11 Test Suites, 22 Unit/PINN Tests, 100% Pass Status).
