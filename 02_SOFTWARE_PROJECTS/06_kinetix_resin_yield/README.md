# Kinetix Resin Yield
> **Polycondensation Kinetic Solver & Alkyd Resin Acid Value Reaction Predictor**

---

## 📌 Executive Summary & Engineering Scope

Kinetic modeling engine for polycondensation esterification reactions (phthalic anhydride, pentaerythritol, vegetable fatty acids) tracking Acid Value reduction over time.

This software module forms a core operational component of the **Monolith Dynamics Industrial Engineering Suite** implemented for **Berger Paints India Limited (Rishra Facility)**.

- **Engineering Domain**: Chemical Reaction Kinetics & Polymer Synthesis
- **Status**: Production-Ready / R&D Deployment
- **Compliance Baseline**: ISO 9001:2015 | OSHA 1910.119 PSM | WBPCB Environmental Guidelines

---

## 🔬 Core Technical Specifications & Architecture

- **Second-order reversible esterification kinetic rate equations**
- **Carothers gel point and degree of polymerization ($X_n$) calculator**
- **Real-time distillation column xylene water-entrapment estimator**

### System Block Architecture

```mermaid
graph TD
    A["Sensors / Data Ingestion"] -->|Sub-50ms Telemetry| B["Kinetix Resin Yield Core Engine"]
    B -->|Mathematical Solvers| C["Process Control & Optimization"]
    C -->|Output Signal| D["Industrial Operator UI / SCADA Interface"]
    B -->|Audit Logging| E["ISO Compliance & Data Store"]
```

---

## 📁 Repository Directory Layout

```
06_kinetix_resin_yield/
├── src/                  ← Core execution scripts, mathematical models & source code
├── diagrams/             ← Process flow diagrams (PFD), P&ID schematics & architecture plots
└── README.md             ← Technical specification whitepaper & system docs
```

---

## 🚀 Execution & Verification

To execute the mathematical model and verification routines:

```bash
# Navigate to the project root directory
cd 02_SOFTWARE_PROJECTS/06_kinetix_resin_yield

# Launch the module via Python runtime
python src/main.py
```
