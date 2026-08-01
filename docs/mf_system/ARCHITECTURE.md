# ARCHITECTURE.md — Monolith Dynamics Master System Topology

## Enterprise Plant Software Architecture

Monolith Dynamics implements a multi-tier micro-frontend and backend architecture for the Berger Paints Rishra Facility.

---

## 1. System Topology

```
+-----------------------------------------------------------------------+
|                 MASTER GATEWAY SERVER (Port 3000)                    |
|        Rate Limiting | Security Headers | CORS | API Key              |
+-----------------------------------------------------------------------+
        |                      |                       |
        v                      v                       v
+---------------+      +---------------+      +------------------+
| SCADA Engine  |      | MES Nexus     |      | NeuralLoom Color |
| Port 3001     |      | Port 5173     |      | Port 3002        |
+---------------+      +---------------+      +------------------+
        |                      |                       |
        v                      v                       v
+---------------+      +---------------+      +------------------+
| SQLite Telem  |      | eBR Batch Log |      | PINN Neural Nets |
+---------------+      +---------------+      +------------------+
```

---

## 2. The 9 Core Engineering Software Products

1. **01_forge_control_scada**: SCADA telemetry ingestion & PLC register bridge.
2. **02_sentinel_mes_nexus**: MES batch dispatcher & Material Review Board (MRB).
3. **03_neuralloom_color_engine**: Kubelka-Munk $\Delta E$ neural color engine.
4. **04_aerotwin_plant_designer**: 3D spatial twin & thermodynamic canvas.
5. **05_sigmacore_reactor_pid**: Alkyd reactor PID loop simulator.
6. **06_kinetix_resin_yield**: Polycondensation kinetic solver & yield engine.
7. **07_apex_pigment_disperser**: HSD shear stress & bead mill grind calculator.
8. **08_tensorstate_rheology**: Non-Newtonian Casson yield stress engine.
9. **09_aetherworks_thermal_audit**: Thermopac vs steam heat exchanger audit.
