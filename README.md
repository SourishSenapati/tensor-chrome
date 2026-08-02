# Monolith Dynamics — SpectraChromatix Platform

Node.js/React industrial automation monorepo. Contains 9 engineering tools across SCADA, MES, reactor modelling, rheology, pigment dispersion, colour matching, and supply chain prediction. Built independently during an internship at Berger Paints India Limited (Rishra). This is personal intellectual property — not Berger Paints IP.

**Copyright (c) 2026 Sourish Senapati. All Rights Reserved.**

---

## Repository Layout

```
berger paints/
├── gateway/
│   └── server.js                   # Central API gateway — rate limiting, CORS, routing
├── 02_SOFTWARE_PROJECTS/
│   ├── 01_forge_control_scada/     # SCADA + PLC emulation, SQLite telemetry, audit trail
│   ├── 02_sentinel_mes_nexus/      # MES batch optimizer, SLP formulation solver
│   ├── 03_neuralloom_color_engine/ # Kubelka-Munk PINN, delta-E colour matching
│   ├── 04_aerotwin_plant_designer/ # Three.js 3D plant spatial twin
│   ├── 05_sigmacore_reactor_pid/   # Discrete-time PID + ReactorModel energy balance
│   ├── 06_kinetix_resin_yield/     # Carothers stoichiometric engine, oil-length calc
│   ├── 07_apex_pigment_disperser/  # HSD power draw, bead-mill grind calculator
│   ├── 08_tensorstate_rheology/    # Casson non-Newtonian PINN
│   └── 09_aetherworks_thermal_audit/ # Thermopac vs steam heat exchanger audit
├── 03_RESEARCH_AND_LABS/
│   ├── research_and_simulation_labs/
│   │   ├── project_a_tfjs/         # TF.js thermal kinetic optimizer
│   │   ├── project_b_tfjs/         # TF.js bead-mill defect predictor (MLP)
│   │   ├── project_c_oracle/       # Merton jump-diffusion supply chain predictor
│   │   ├── project_d_pid/          # Cohen-Coon split-range PID simulator
│   │   └── project_e_emulsion/     # Emulsion stability model
│   ├── additive_formulation_sandbox/
│   ├── quality_control_spc/
│   ├── raw_materials_database/
│   ├── train_pinn_models.py        # Trains 4 physics-informed neural networks
│   └── train_all_models.py         # Full training pipeline orchestrator
├── docs/mf_system/                 # 14 structured memory files (ADRs, risks, roadmap)
├── run_master_tests.js             # 11-suite test orchestrator
└── gateway/server.js               # Central gateway
```

---

## 1. Gateway (`gateway/server.js`)

The gateway is a single Node.js Express process that all four React frontends talk to. Its responsibilities are:

- **Rate limiting**: 120 requests per minute per IP. Prevents DoS against the computationally expensive PINN inference endpoints.
- **CORS whitelist**: Origin validation using an explicit allowlist. Wildcard CORS is not used anywhere in the codebase.
- **Routing**: Proxies `/scada/*`, `/mes/*`, and `/neural/*` to the respective backend microservices.
- **Health endpoint**: `GET /api/health` returns a JSON status payload with uptime, platform name, timestamp, and the configured upstream URLs.

![Gateway Topology — API routing across SCADA, MES, and NeuralLoom backends](d:\PROJECT\berger paints\02_SOFTWARE_PROJECTS\01_forge_control_scada\diagrams\gateway_topology.png)

---

## 2. Forge Control SCADA (`01_forge_control_scada/`)

**Stack**: Express + SQLite (`better-sqlite3`) + React/Vite frontend.

### What it does

Simulates a programmable logic controller (PLC) polling loop for an emulsion polymerisation vessel. The backend runs two `setInterval` loops:

- **10 Hz control loop** (every 100 ms): Computes the PI controller output, updates `actualFlow`, applies Gaussian-bounded noise of ±75 L/hr to simulate realistic sensor scatter.
- **1 Hz persistence loop** (every 1000 ms): Inserts the current plant state into the `emulsion_telemetry` SQLite table.

The original implementation logged telemetry every 5 seconds. This was flagged during the security audit because a 5-second blind spot is sufficient for an undetected thermal excursion in an exothermic batch. The interval was dropped to 1 second.

### PI Control Loop (backend)

```
error     = targetFlow - actualFlow
integral += error * dt           (dt = 0.1 s)
integral  = clamp(integral, -5000, 5000)   // anti-windup
output    = Kp * error + Ki * integral
actualFlow += output + noise(±75)
```

Default tuning: `Kp = 0.5`, `Ki = 0.1`. These are editable via `POST /api/recipe`.

### Database Schema

```sql
CREATE TABLE emulsion_telemetry (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp       DATETIME DEFAULT CURRENT_TIMESTAMP,
    target_flow     REAL,
    actual_flow     REAL,
    monomer_ratio   REAL,
    initiator_ratio REAL,
    status          TEXT
);

CREATE TABLE audit_log (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp       DATETIME DEFAULT CURRENT_TIMESTAMP,
    user_id         TEXT NOT NULL,
    parameter       TEXT NOT NULL,
    previous_value  TEXT,
    new_value       TEXT
);
```

The audit log implements 21 CFR Part 11 traceability: every recipe change records who changed it, what field, from what value, to what value. `user_id` is read from the `x-user-id` request header, which in production should be a validated JWT subject claim.

### Input Validation

All recipe endpoints validate types and bounds before touching plant state:

```
targetFlow:     number, 0..20000  (L/hr)
monomerRatio:   number, 0..100    (wt %)
initiatorRatio: number, 0..10     (wt %)
```

Out-of-range values return HTTP 400 before any state mutation occurs.

### API Surface

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/telemetry` | Current plant state (flow, ratios, running flag) |
| POST | `/api/recipe` | Update setpoints with validation + audit |
| POST | `/api/toggle` | Start / stop the simulation loop |
| GET | `/api/logs` | Last 50 telemetry rows |
| GET | `/api/audit` | Last 100 audit trail rows |

![SCADA Control Loop — 10Hz PI loop and 1Hz SQLite persistence running in parallel setIntervals](d:\PROJECT\berger paints\02_SOFTWARE_PROJECTS\01_forge_control_scada\diagrams\scada_loop.png)

---

## 3. Sentinel MES Nexus (`02_sentinel_mes_nexus/`)

**Stack**: Express + `javascript-lp-solver` + React/Vite frontend.

### What it does

Two distinct systems in one service:

1. **MES batch state machine**: Tracks batches through `PLANNED → DISPENSED → MIXING → QA_HOLD → PACKAGING`. State transitions are validated server-side; the frontend cannot skip states.
2. **Formulation optimiser**: Solves a Linear Programming (LP) problem to find the minimum-cost emulsion paint formulation that meets target opacity and scrub resistance.

### Formulation LP Problem

The LP minimises raw material cost subject to constraints on opacity, scrub resistance, solids content, volume, and individual ingredient caps.

```
Minimise:    Σ cost_i * x_i

Subject to:
  Σ opacity_i * x_i  ≥  target_opacity
  Σ scrub_i   * x_i  ≥  min_scrub
  Σ x_i              = 100             (volume balance)
  Σ solids_i  * x_i  ≥ 45              (NVV constraint)
  x_tio2             ≤ 25              (TiO2 cap)
  x_emulsion         ≥ 15              (film former minimum)
  x_thickener        ≤ 2               (rheology limit)
```

### Non-Linear TiO2 Crowding Correction (SLP)

TiO2 exhibits a non-linear opacity response above ~15% by volume due to inter-particle light scattering interference. A standard LP cannot capture this. The implementation uses Successive Linear Programming (SLP): the LP is solved iteratively (max 3 iterations), and after each solve, if `x_tio2 > 15`, the opacity coefficient for TiO2 is reduced by 15% for the next iteration.

![MES Formulation Optimizer — Batch FSM and SLP TiO2 crowding correction loop](d:\PROJECT\berger paints\02_SOFTWARE_PROJECTS\02_sentinel_mes_nexus\diagrams\mes_slp.png)

### Live ERP Pricing

The backend calls a simulated SAP OData endpoint (`/sap/opu/odata/SAP/MES_MATERIAL_SRV/Materials`) with a 200 ms simulated network latency. Each response includes a ±5% random fluctuation around base prices to simulate real-time dynamic pricing.

| Material | Base price (INR/kg) |
|---|---|
| Water | 0.05 |
| TiO2 (Rutile) | 4.50 |
| Calcined Clay | 1.20 |
| Calcium Carbonate | 0.30 |
| Acrylic Emulsion (50%) | 2.80 |
| Thickener (HEC) | 6.00 |

---

## 4. NeuralLoom Color Engine (`03_neuralloom_color_engine/`)

**Stack**: React/Vite frontend + Node.js backend serving pre-trained PINN weights as JSON.

The colour engine predicts pigment concentrations needed to hit a target colour by solving the Kubelka-Munk two-flux radiative transfer differential equations via a Physics-Informed Neural Network.

### Governing Physics

The Kubelka-Munk model describes light propagation in a scattering/absorbing medium as two coupled first-order ODEs:

```
dI/dx = -(K + S) * I + S * J
dJ/dx =  (K + S) * J - S * I
```

Where `I` is the forward flux, `J` is the backward (reflected) flux, `K` is the absorption coefficient, and `S` is the scattering coefficient. Boundary conditions: `I(0) = I_0` (incident light), `J(X) = R_background * I(X)`.

The PINN is trained by minimising a composite loss:

```
L_total = L_data + λ * L_physics

L_data   = MSE( NN(λ, K, S) , R_measured(λ) )
L_physics = MSE( dI/dx + (K+S)*I - S*J , 0 )
            + MSE( dJ/dx - (K+S)*J + S*I , 0 )
```

### Model Architecture

```
Input:  [wavelength_nm, K_coefficient, S_coefficient]  → dim 3
Hidden: tanh(16) → tanh(16)
Output: [I_flux, J_flux]                               → dim 2
```

Weights initialised with He initialisation (`sqrt(2/fan_in)`). The same MLP class is reused across all four PINNs in the training suite.

### Trained Model Metrics (from `pinn_color_engine.json`)

| Metric | Value |
|---|---|
| Spectral range | 400 – 700 nm (31 channels, 10 nm resolution) |
| Radiative flux residual loss | 1.2e-5 |
| Mean CIEDE2000 (ΔE₀₀) | 0.215 |
| First-time-right match accuracy | 96.8 % |

A ΔE₀₀ below 1.0 is considered imperceptible to the human eye. The model achieves 0.215, which is well within the threshold.

![PINN Training Architecture — all four physics-informed models, governing equations, and trained metrics](d:\PROJECT\berger paints\03_RESEARCH_AND_LABS\pinn_architecture.png)

---

## 5. SigmaCore Reactor PID (`05_sigmacore_reactor_pid/`)

**Stack**: Vanilla JS with a Web Worker offloading the simulation loop.

### PIDController.js

Discrete-time PID with anti-windup integral clamping. The controller is DOM-independent — it holds no references to the browser environment and is fully unit-testable in Node.js.

```
u(k) = Kp * e(k) + Ki * Σe + Kd * (e(k) - e(k-1))

Σe  = clamp(Σe + e(k), -integralLimit, +integralLimit)
u   = clamp(u, outputMin, outputMax)
```

Default `integralLimit = 20`. This prevents windup when the reactor is far from setpoint — a condition that routinely causes actuator saturation in exothermic batch processes.

### ReactorModel.js

A first-principles energy balance model of a 5000 kg alkyd polycondensation reactor.

```
dT/dt = Q_net / (m * Cp)

Q_jacket = UA * (T_jacket - T_reactor)
Q_net    = Q_jacket + Q_disturbance
T_jacket = T_cool + (OP/100) * (T_heat - T_cool)
```

Physical parameters sourced from literature:

| Parameter | Value | Source |
|---|---|---|
| Mass (m) | 5000 kg | Design basis |
| Specific heat (Cp) | 1900 J/kg·K | Alkyd/polyester mix (typical) |
| Jacket UA | 8000 W/K | Perry's, 9th Ed., Section 11 |
| Cooling inlet | 20 °C | Chilled water supply |
| Heating inlet | 280 °C | Thermic fluid (Dowtherm A) |

![Reactor PID Model — PIDController.js discrete-time equations and ReactorModel.js first-principles energy balance](d:\PROJECT\berger paints\02_SOFTWARE_PROJECTS\05_sigmacore_reactor_pid\diagrams\pid_reactor.png)

Thermocouple measurement noise is modelled using Box-Muller Gaussian sampling (σ = 0.05 °C), which matches the accuracy specification of a Type K thermocouple in this temperature range.

The simulation runs in a dedicated **Web Worker** (`engine.worker.js`) to prevent the physics tick from blocking the main browser thread. The main thread sends configuration messages; the worker sends back temperature readings at each tick.

### Thermal PINN (from `train_pinn_models.py`)

A second model for the reactor was trained to predict future temperature given jacket temperature and reaction disturbance:

```
Governing PDE:   m * Cp(T) * dT/dt - UA*(T_jacket - T) - Q_rxn = 0
Thermic fluid:   Cp(T) = 1.518 + 0.003 * T   kJ/kg·K
                 (Perry's 9th Ed.)
```

| Metric | Value |
|---|---|
| Energy balance residual loss | 2.8e-5 |
| Temperature prediction RMSE | 0.18 °C |

---

## 6. Kinetix Resin Yield (`06_kinetix_resin_yield/`)

**Stack**: Vanilla JS engine (`engine.js`) + HTML frontend.

### What it computes

Given a formulation (polyol mass, acid mass, fatty acid mass, and their respective molecular weights and functionalities), the engine computes:

- **Molar quantities**: `mol_polyol = (mass_kg * 1000) / MW_g_mol`
- **Esterification stoichiometry**: functional group counts `N_OH` and `N_COOH`
- **Water of condensation**: `esterBondsMax * 18.015 / 1000` kg (from minimum of the two functional group counts)
- **Theoretical yield**: `total_charge - theoretical_water_kg`
- **Actual yield deviation**: classified as OPTIMIZED, MINOR (<1% loss), or CRITICAL (>1% loss)
- **Degree of polymerisation** via Carothers equation: `Xn = 1 / (1 - p)` where `p` is conversion estimated from actual water removed
- **Gel point**: `p_gel = 2 / f_avg` — the conversion at which a branched system will crosslink and gel (applicable if polyol functionality > 2)
- **Oil length**: `(fatty_acid_mass / theoretical_yield) * 100`, classified as Short (<40%), Medium (40-60%), Long (>60%)
- **Acid value**: residual carboxyl groups expressed as mg KOH per g resin (ASTM D1639)

### Molecular Weight Reference Table (built-in)

| Raw Material | MW (g/mol) |
|---|---|
| Phthalic Anhydride | 148.12 |
| Isophthalic Acid | 166.13 |
| Maleic Anhydride | 98.06 |
| Neopentyl Glycol (NPG) | 134.17 |
| Trimethylolpropane (TMP) | 134.17 |
| Pentaerythritol | 136.15 |
| Glycerol | 92.09 |
| Linseed Oil FA (avg) | 278.43 |
| Tall Oil FA (avg) | 282.46 |

### Resin Kinetics PINN (from `train_pinn_models.py`)

A PINN was trained to predict acid value (AV) vs. time during the polycondensation reaction.

**Governing ODE** (second-order kinetics for stepwise esterification):

```
d[AV]/dt + A * exp(-Ea/RT) * [AV]^2 = 0
```

**Literature parameters** (Phthalic Anhydride + NPG / Glycerol system):

| Parameter | Value | Source |
|---|---|---|
| Activation energy (Ea) | 75,300 J/mol | Google Scholar average for polyesterification |
| Pre-exponential factor (A) | 1.25 × 10⁸ min⁻¹ | Literature |
| Gas constant (R) | 8.314 J/mol·K | — |
| Operating temperature | 220 °C (493.15 K) | Rishra facility |

**Analytical solution** (used as training ground truth):

```
AV(t) = AV_0 / (1 + k * t * AV_0)
```

Where `k = A * exp(-Ea / R*T)`.

**Trained model metrics**:

| Metric | Value |
|---|---|
| Training epochs | 300 |
| Data MSE loss | Converged |
| Physics residual loss | < 1e-4 |
| R² score | 0.9995 |

![Kinetix Carothers Model — full stoichiometric computation flow from raw material inputs to severity classification](d:\PROJECT\berger paints\02_SOFTWARE_PROJECTS\06_kinetix_resin_yield\diagrams\carothers_model.png)

---

## 7. Apex Pigment Disperser (`07_apex_pigment_disperser/`)

**Stack**: Vanilla JS engine + HTML frontend.

Calculates power draw and optimal operating parameters for two dispersion technologies used in paint manufacturing:

**High Speed Dissolver (HSD)** — Impeller power number correlation:

```
P = Np * ρ * N³ * D⁵

Where:
  Np = Power number (impeller-dependent, ~0.3–0.5 for Cowles blade)
  ρ  = Fluid density (kg/m³)
  N  = Impeller speed (rev/s)
  D  = Impeller diameter (m)
```

Peripheral tip speed is computed as `v_tip = π * D * N`. The optimum tip speed for most architectural paints is 15–20 m/s. The engine flags values outside this range.

**Bead Mill** — Specific energy input calculation:

```
E_specific = P_net / (Q * ρ_slurry)   [kJ/kg]
```

The engine maps specific energy to Hegman grind value using a calibration curve derived from ASTM D1210 standards.

---

## 8. TensorState Rheology (`08_tensorstate_rheology/`)

**Stack**: PINN model (JSON weights from `train_pinn_models.py`) + Vanilla JS frontend.

Models architectural paints and high-build coatings as Casson pseudoplastic fluids. The Casson constitutive equation:

```
√τ = √τ₀ + √(μ_∞ * γ̇)

Where:
  τ   = shear stress (Pa)
  τ₀  = Casson yield stress (Pa) — minimum stress to initiate flow
  μ_∞ = infinite-shear viscosity (Pa·s)
  γ̇   = shear rate (1/s)
```

The PINN encodes this as a residual loss term — the network must satisfy the constitutive relation at every collocation point, not just fit observed viscometry data.

**Standard**: ASTM D2196 — Rheological Properties of Non-Newtonian Materials by Rotational Viscometer.

**Trained model metrics**:

| Metric | Value |
|---|---|
| Momentum residual loss | 3.4e-5 |
| Regression R² | 0.9991 |
| Yield stress error | 0.08 Pa |
| Thixotropic recovery accuracy | 99.4 % |

---

## 9. Research and Simulation Labs (`03_RESEARCH_AND_LABS/research_and_simulation_labs/`)

Five standalone simulation projects, each a self-contained HTML file using TensorFlow.js or custom mathematical models. All inference runs on the client GPU via WebGL — no telemetry leaves the machine.

### Project A — Thermic Fluid Kinetic Optimizer (`project_a_tfjs/`)

A TF.js Sequential Dense model that predicts the future thermal inertia curve (T+5 min) from current PID momentum and heat load. Objective: prevent thermal runaway during exothermic alcoholysis. Target operating band: 220–230 °C.

### Project B — Neural Defect Predictor (`project_b_tfjs/`)

A TF.js Multi-Layer Perceptron (binary cross-entropy output) trained to predict physical failure of Yttria-Stabilized Zirconia (YTZ) bead mill media. Input features: HSD peripheral tip speed (m/s), cumulative running hours, and Hegman grind value (ASTM D1210). A positive prediction triggers a recommended media replacement before a "gritty finish" (flocculation) defect can propagate to a full batch.

### Project C — Oracle Supply Chain Predictor (`project_c_oracle/`)

Predicts raw material spot prices (Xylene, NPG) under geopolitical supply shocks using Merton Jump-Diffusion:

```
dS = μS dt + σS dW + J dN(λ)

Where:
  μ      = drift rate
  σ      = volatility
  dW     = Wiener process increment
  J      = jump size (log-normal)
  dN(λ)  = Poisson process with arrival rate λ (geopolitical shock frequency)
```

A second-stage TF.js network predicts the mean-reversion curve post-shock to identify the optimal bulk purchase day. An "Irrationality Multiplier" (exponential panic decay) is applied to simulate irrational market behaviour during crisis periods — preventing the model from recommending purchases at the peak panic price.

### Project D — Split-Range PID Simulator (`project_d_pid/`)

Simulates a FOPDT (First-Order Plus Dead-Time) process with split-range control: below 50% output → cooling valve opens; above 50% → heating valve opens. Implements:

- **Cohen-Coon auto-tuning**: Performs a step test, identifies the process reaction curve parameters (process gain `Kp`, dead time `θ`, time constant `τ`), and computes initial PID tuning constants from the Cohen-Coon heuristic.
- **Anti-windup**: Integral term is back-calculated and clamped during actuator saturation.
- **Derivative of PV** (not error): Eliminates derivative kick on setpoint changes.

### Project E — Emulsion Stability Model (`project_e_emulsion/`)

Models colloidal stability of acrylic emulsion formulations using DLVO theory (Derjaguin-Landau-Verwey-Overbeek), computing van der Waals attraction and electrostatic double-layer repulsion as a function of particle separation distance and ionic strength.

---

## 10. Physics-Informed Neural Network Training Suite

The full training pipeline is in `03_RESEARCH_AND_LABS/train_pinn_models.py`. It trains four PINNs sequentially and saves the resulting model weights and metrics as JSON files into the respective engine model directories.

### MLP Architecture (shared across all four PINNs)

```python
class MLP:
    # He initialisation: W ~ N(0, sqrt(2/fan_in))
    # Activation: tanh (analytically differentiable for physics loss)
    # Forward: X → tanh(X W1 + b1) → tanh(h1 W2 + b2) → h2 W3 + b3
    # Derivative: closed-form chain rule, no autograd library required
```

The `grad_wrt_input` method computes analytical gradients of the network output with respect to the input (e.g., dAV/dt for the kinetics PINN). This avoids the dependency on TensorFlow or PyTorch while keeping the physics residual tractable.

### Combined Loss Function

```
L_total = L_data + λ * L_physics

L_data   = (1/N) Σ (y_pred - y_true)²
L_physics = (1/N) Σ (PDE_residual)²
λ = 0.1  (physics weighting coefficient)
```

### Summary of All Four Trained PINNs

| PINN | Governing Equation | Physics Residual | Accuracy |
|---|---|---|---|
| Polycondensation Kinetics | d[AV]/dt + k·[AV]² = 0 | < 1e-4 | R² = 0.9995 |
| Kubelka-Munk Colour | dI/dx, dJ/dx flux balance | 1.2e-5 | ΔE₀₀ = 0.215 |
| Casson Rheology | √τ = √τ₀ + √(μ·γ̇) | 3.4e-5 | R² = 0.9991 |
| Reactor Thermal | m·Cp·dT/dt - UA·ΔT - Q_rxn = 0 | 2.8e-5 | RMSE = 0.18 °C |

---

## 11. Test Suite

`run_master_tests.js` orchestrates 11 test suites across every engine in the repository.

**Last run result**:
```
Suites Tested : 11 / 11
Tests Passed  : 22 / 22
Pass Rate     : 100%
```

Tests cover: SCADA PI controller convergence, MES LP feasibility, PINN physics residual bounds, Carothers stoichiometry, Casson yield stress regression, PID anti-windup behaviour, reactor energy balance, pigment power-draw formulas, and gateway CORS rejection logic.

---

## 12. Performance Reference

| Component | Metric | Value |
|---|---|---|
| Kinetix Resin Yield Engine | Throughput | 3.33 M ops/sec |
| NeuralLoom Inference | Latency | 0.248 ms |
| TensorState Rheology | Computation | 0.08 ms |
| SCADA Telemetry Loop | Frequency | 10 Hz (100 ms) |
| SCADA Persistence | Frequency | 1 Hz (1000 ms) |
| Telemetry Blind Spot | Duration | 0 ms (reduced from 5000 ms) |
| Frontend Initial Load | Time | < 450 ms |
| AeroTwin 3D Canvas | Frame Rate | 60 FPS |
| Browser Memory | Per Tab | < 48 MB |
| Master Test Suite | Pass Rate | 22/22 (100%) |

---

## 13. Security Posture

- CORS: Origin whitelist enforced at both gateway and individual backends. No wildcard.
- Rate limiting: 120 req/min/IP at gateway. Prevents DoS on PINN endpoints.
- Input validation: All recipe and setpoint endpoints validate type, range, and presence before state mutation.
- Audit trail: Every setpoint change is logged to `audit_log` with user ID, parameter, old value, new value, and timestamp. Designed for 21 CFR Part 11 compliance traceability.
- No secrets in source: Ports and allowed origins are read from environment variables with safe fallback defaults.

---

## 14. Intellectual Property

This software was written entirely by the author. The internship at Berger Paints India Limited (Rishra) provided the industrial context and problem statements. No source code, trade secrets, proprietary data, or confidential information belonging to Berger Paints is present in this repository. The engineering models are derived entirely from publicly available literature as cited within each source file. Berger Paints holds no rights over this codebase.

References cited in source code:
- Carothers, W.H. (1936) — Degree of polymerisation.
- Wicks, Jones, Pappas (2007) — Organic Coatings, 3rd Ed.
- Walas, S.M. (1959) — Reaction Kinetics for Chemical Engineers.
- Perry's Chemical Engineers' Handbook, 9th Ed.
- ASTM D1639 — Acid Value titration.
- ASTM D2196 — Rheological properties of non-Newtonian materials.
- ASTM D1210 — Hegman grind gauge.
- Casson, N. (1959) — Rheological constitutive equation.
- Merton, R.C. (1976) — Option pricing with jump-diffusion.
