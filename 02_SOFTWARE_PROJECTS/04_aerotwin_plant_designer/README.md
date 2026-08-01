# AeroTwin Plant Designer
> **Real-Time Plant Topology Canvas & Equipment Spatial Twin Generator**

---

## 📌 Executive Summary & Engineering Scope

Interactive 2D/3D web-based CAD engine for designing chemical plant layouts, piping & instrumentation diagrams (P&ID), and equipment spatial placement.

This software module forms a core operational component of the **Monolith Dynamics Industrial Engineering Suite** implemented for **Berger Paints India Limited (Rishra Facility)**.

- **Engineering Domain**: Plant Design & Digital Twin Engineering
- **Status**: Production-Ready / R&D Deployment
- **Compliance Baseline**: ISO 9001:2015 | OSHA 1910.119 PSM | WBPCB Environmental Guidelines

---

## 🔬 Core Technical Specifications & Architecture

- **WebGL/Canvas2D hardware-accelerated P&ID schematic editor**
- **Dynamic pipe sizing based on fluid velocity constraints ($v \le 2.5 \text{ m/s}$)**
- **Automatic bill of materials (BOM) export with equipment specs**

### System Block Architecture

```mermaid
graph TD
    A["Sensors / Data Ingestion"] -->|Sub-50ms Telemetry| B["AeroTwin Plant Designer Core Engine"]
    B -->|Mathematical Solvers| C["Process Control & Optimization"]
    C -->|Output Signal| D["Industrial Operator UI / SCADA Interface"]
    B -->|Audit Logging| E["ISO Compliance & Data Store"]
```

---

## 📁 Repository Directory Layout

```
04_aerotwin_plant_designer/
├── src/                  ← Core execution scripts, mathematical models & source code
├── diagrams/             ← Process flow diagrams (PFD), P&ID schematics & architecture plots
└── README.md             ← Technical specification whitepaper & system docs
```

---

## 🚀 Execution & Verification

To execute the mathematical model and verification routines:

```bash
# Navigate to the project root directory
cd 02_SOFTWARE_PROJECTS/04_aerotwin_plant_designer

# Launch the module via Python runtime
python src/main.py
```
