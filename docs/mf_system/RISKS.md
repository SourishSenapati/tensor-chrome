# RISKS.md — Industrial Risk Register & Mitigations

## Continuous Risk Analysis & Mitigation Matrix

This document tracks technical, operational, security, and physical plant risks associated with Monolith Dynamics deployment at the Rishra Facility.

---

## 1. Active Risk Register

| Risk ID | Vulnerability / Threat Scenario | Impact | Likelihood | Mitigation Control | Risk Status |
|---|---|---|---|---|---|
| **RISK-01** | Reactor runaway during alkyd polycondensation | HIGH | LOW | Ziegler-Nichols PID thermal loop with emergency split-range cooling valve override. | MITIGATED |
| **RISK-02** | High-pressure steam line burst | HIGH | MEDIUM | Transitioned to near-atmospheric Dowtherm A thermic fluid loop (6.48 bar at 220°C). | MITIGATED |
| **RISK-03** | Off-spec paint batch color drift | MEDIUM | MEDIUM | NeuralLoom Kubelka-Munk PINN achieving sub-0.3 $\Delta E_{2000}$ first-time-right match. | MITIGATED |
| **RISK-04** | Unauthorized SCADA telemetry mutation | HIGH | LOW | Gateway API key authentication, IP rate limiting, parameter prepared statements. | MITIGATED |
| **RISK-05** | Loss of network connectivity to gateway | MEDIUM | LOW | Local offline PWA service worker caching (`sw.js`) & edge fallback mode. | MITIGATED |
