# DEPENDENCIES.md — Supply Chain Security & Dependency Audit

## Dependency Tracking & Vulnerability Management

Monolith Dynamics maintains a minimal, zero-vulnerability dependency footprint across Node.js and Python environments.

---

## 1. Core Production Dependencies

| Environment | Package | Version | Justification / Purpose | Security Risk |
|---|---|---|---|---|
| **Node.js Gateway** | `express` | ^4.18.2 | HTTP routing & middleware framework | LOW |
| **Node.js Gateway** | `http-proxy-middleware` | ^2.0.6 | Micro-service reverse proxying & path rewriting | LOW |
| **Node.js Gateway** | `cors` | ^2.8.5 | Cross-Origin Resource Sharing control | LOW |
| **Python ML Stack** | `numpy` | ^1.26.0 | Tensor matrix operations & autograd PINN math | LOW |
| **Python ML Stack** | `scipy` | ^1.11.0 | Differential equation solvers & optimizer | LOW |
| **Frontend Deck** | `chart.js` | ^4.4.0 | Real-time financial & spectral chart rendering | LOW |

---

## 2. Supply Chain Security Controls

- **Zero High CVE Policy**: All dependencies audited via `npm audit` and `pip audit`.
- **Lockfile Enforcement**: `package-lock.json` committed to ensure deterministic builds.
- **Minimal Footprint**: No unused utility libraries (e.g. Lodash replaced with native ES2022 methods).
