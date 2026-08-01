# Apex Pigment Disperser
> **High-Speed Sawtooth Impeller Shear Stress & Bead Mill Sub-Micron Grind Calculator**

---

## 📌 Executive Summary & Engineering Scope

Fluid dynamics and shear stress modeling tool for High-Speed Dispersers (HSD) and horizontal media bead mills in solvent/water-based paint grinding operations.

This software module forms a core operational component of the **Monolith Dynamics Industrial Engineering Suite** implemented for **Berger Paints India Limited (Rishra Facility)**.

- **Engineering Domain**: Transport Phenomena & Particle Size Distribution
- **Status**: Production-Ready / R&D Deployment
- **Compliance Baseline**: ISO 9001:2015 | OSHA 1910.119 PSM | WBPCB Environmental Guidelines

---

## 🔬 Core Technical Specifications & Architecture

- **Impeller tip speed solver ($u = \pi D N / 60$) with $25 \text{ m/s}$ target optimization**
- **Hegman gauge micrometer particle size conversion and power draw calculator**
- **Bead mill residence time distribution (RTD) and cooling load solver**

### System Block Architecture

```mermaid
graph TD
    A["Sensors / Data Ingestion"] -->|Sub-50ms Telemetry| B["Apex Pigment Disperser Core Engine"]
    B -->|Mathematical Solvers| C["Process Control & Optimization"]
    C -->|Output Signal| D["Industrial Operator UI / SCADA Interface"]
    B -->|Audit Logging| E["ISO Compliance & Data Store"]
```

---

## 📁 Repository Directory Layout

```
07_apex_pigment_disperser/
├── src/                  ← Core execution scripts, mathematical models & source code
├── diagrams/             ← Process flow diagrams (PFD), P&ID schematics & architecture plots
└── README.md             ← Technical specification whitepaper & system docs
```

---

## 🚀 Execution & Verification

To execute the mathematical model and verification routines:

```bash
# Navigate to the project root directory
cd 02_SOFTWARE_PROJECTS/07_apex_pigment_disperser

# Launch the module via Python runtime
python src/main.py
```
