# DARK_FACTORY_REDTEAM.md — Red Team Vulnerability & Dark Factory Assessment

## Red Team Attack Surface & Autonomous Plant Security

This audit evaluates security risks associated with transition toward fully autonomous ("Dark Factory") chemical batch production at the Rishra facility.

---

## 1. Red Team Attack Matrix

| Subsystem | Threat Scenario | Attack Vector | Mitigation Control | Risk Level |
|---|---|---|---|---|
| **SCADA Bridge** | PLC Register Hijacking | Spoofed Modbus TCP packets | TLS mutual authentication & IP white-listing. | LOW |
| **MES Batch Engine** | Unauthorized Batch Release | API tampering on `/api/mes/dispatch` | HMAC request signing & role-based token auth. | LOW |
| **Color AI Engine** | Poisoned Reflectance Vector | Adversarial spectrum input | Spectral range bounds validation ($400-700\text{nm}$, $R \in [0,1]$). | LOW |
| **Gateway Proxy** | Resource Exhaustion (DoS) | HTTP flood | Sliding-window rate limiter (120 req/min). | LOW |

---

## 2. Dark Factory Safety Directives

- **Hard Interlocks**: Physical hardware thermocouple interlocks override software commands if reactor temperature exceeds 250°C.
- **Fail Closed**: Valve actuators default to closed position upon loss of SCADA heartbeat.
