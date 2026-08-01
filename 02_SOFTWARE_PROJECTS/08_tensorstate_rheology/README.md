# TensorState Rheology
> **Non-Newtonian Casson Yield Stress Engine & Anti-Sagging Viscosity Blender**

---

## 📌 Executive Summary & Engineering Scope

Rheological characterization tool for paint formulation, modeling shear-thinning thixotropic behavior, Casson yield stress ($	au_0$), and Stormer/Krebs viscosity.

This software module forms a core operational component of the **Monolith Dynamics Industrial Engineering Suite** implemented for **Berger Paints India Limited (Rishra Facility)**.

- **Engineering Domain**: Rheology & Fluid Mechanics
- **Status**: Production-Ready / R&D Deployment
- **Compliance Baseline**: ISO 9001:2015 | OSHA 1910.119 PSM | WBPCB Environmental Guidelines

---

## 🔬 Core Technical Specifications & Architecture

- **Casson and Herschel-Bulkley non-Newtonian flow curve fitting**
- **Anti-sagging and leveling index predictor based on low-shear recovery**
- **Multi-component viscosity blending logarithmic mixture rule**

### System Block Architecture

```mermaid
graph TD
    A["Sensors / Data Ingestion"] -->|Sub-50ms Telemetry| B["TensorState Rheology Core Engine"]
    B -->|Mathematical Solvers| C["Process Control & Optimization"]
    C -->|Output Signal| D["Industrial Operator UI / SCADA Interface"]
    B -->|Audit Logging| E["ISO Compliance & Data Store"]
```

---

## 📁 Repository Directory Layout

```
08_tensorstate_rheology/
├── src/                  ← Core execution scripts, mathematical models & source code
├── diagrams/             ← Process flow diagrams (PFD), P&ID schematics & architecture plots
└── README.md             ← Technical specification whitepaper & system docs
```

---

## 🚀 Execution & Verification

To execute the mathematical model and verification routines:

```bash
# Navigate to the project root directory
cd 02_SOFTWARE_PROJECTS/08_tensorstate_rheology

# Launch the module via Python runtime
python src/main.py
```
