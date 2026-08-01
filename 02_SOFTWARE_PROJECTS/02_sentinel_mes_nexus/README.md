# Sentinel MES Nexus
> **Manufacturing Execution System & Material Review Board (MRB) Batch Dispatcher**

---

## 📌 Executive Summary & Engineering Scope

Plant-wide execution system linking shop-floor execution to Oracle OPM ERP. Handles batch routing, operator sign-offs, and non-conforming product concession logs.

This software module forms a core operational component of the **Monolith Dynamics Industrial Engineering Suite** implemented for **Berger Paints India Limited (Rishra Facility)**.

- **Engineering Domain**: Manufacturing Operations & ERP Integration
- **Status**: Production-Ready / R&D Deployment
- **Compliance Baseline**: ISO 9001:2015 | OSHA 1910.119 PSM | WBPCB Environmental Guidelines

---

## 🔬 Core Technical Specifications & Architecture

- **Oracle Process Manufacturing (OPM) bi-directional REST sync**
- **Digital Material Review Board (MRB) workflow for batch concession logging**
- **ISO 9001:2015 traceability audit trail with SHA-256 batch signatures**

### System Block Architecture

```mermaid
graph TD
    A["Sensors / Data Ingestion"] -->|Sub-50ms Telemetry| B["Sentinel MES Nexus Core Engine"]
    B -->|Mathematical Solvers| C["Process Control & Optimization"]
    C -->|Output Signal| D["Industrial Operator UI / SCADA Interface"]
    B -->|Audit Logging| E["ISO Compliance & Data Store"]
```

---

## 📁 Repository Directory Layout

```
02_sentinel_mes_nexus/
├── src/                  ← Core execution scripts, mathematical models & source code
├── diagrams/             ← Process flow diagrams (PFD), P&ID schematics & architecture plots
└── README.md             ← Technical specification whitepaper & system docs
```

---

## 🚀 Execution & Verification

To execute the mathematical model and verification routines:

```bash
# Navigate to the project root directory
cd 02_SOFTWARE_PROJECTS/02_sentinel_mes_nexus

# Launch the module via Python runtime
python src/main.py
```
