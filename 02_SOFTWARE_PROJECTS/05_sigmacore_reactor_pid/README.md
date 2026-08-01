# SigmaCore Reactor PID
> **Alkyd Reactor Limpet Coil Heat Transfer & Ziegler-Nichols PID Loop Simulator**

---

## 📌 Executive Summary & Engineering Scope

High-fidelity dynamic simulation of 25 MT alkyd resin reactor jacket dynamics, thermic fluid heat exchange, and closed-loop PID temperature regulation.

This software module forms a core operational component of the **Monolith Dynamics Industrial Engineering Suite** implemented for **Berger Paints India Limited (Rishra Facility)**.

- **Engineering Domain**: Chemical Reactor Dynamics & Process Control
- **Status**: Production-Ready / R&D Deployment
- **Compliance Baseline**: ISO 9001:2015 | OSHA 1910.119 PSM | WBPCB Environmental Guidelines

---

## 🔬 Core Technical Specifications & Architecture

- **Non-linear ODE numerical solver for batch reactor thermal balance**
- **Ziegler-Nichols & Cohen-Coon closed-loop PID tuning routines**
- **Thermic fluid (Dowtherm A) vs cooling water valve split-range control**

### System Block Architecture

```mermaid
graph TD
    A["Sensors / Data Ingestion"] -->|Sub-50ms Telemetry| B["SigmaCore Reactor PID Core Engine"]
    B -->|Mathematical Solvers| C["Process Control & Optimization"]
    C -->|Output Signal| D["Industrial Operator UI / SCADA Interface"]
    B -->|Audit Logging| E["ISO Compliance & Data Store"]
```

---

## 📁 Repository Directory Layout

```
05_sigmacore_reactor_pid/
├── src/                  ← Core execution scripts, mathematical models & source code
├── diagrams/             ← Process flow diagrams (PFD), P&ID schematics & architecture plots
└── README.md             ← Technical specification whitepaper & system docs
```

---

## 🚀 Execution & Verification

To execute the mathematical model and verification routines:

```bash
# Navigate to the project root directory
cd 02_SOFTWARE_PROJECTS/05_sigmacore_reactor_pid

# Launch the module via Python runtime
python src/main.py
```
