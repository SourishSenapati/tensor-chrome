# Appendix C: System Specifications
*Estimated: ~5 pages*

---

## C.1 Development Environment

| Component | Specification |
|---|---|
| OS | Windows 11 Pro |
| CPU | *(model, cores, GHz)* |
| RAM | *(GB)* |
| Storage | *(type, GB)* |
| IDE | VS Code *(version)* |
| Node.js | *(version)* |
| npm | *(version)* |
| Git | *(version)* |
| Browser (dev) | Chrome *(version)* |

---

## C.2 Software Dependencies (Root Package)

*(From `package.json` at project root)*

```json
{
  "dependencies": {
    // paste from package.json
  },
  "devDependencies": {
    // paste from package.json
  }
}
```

---

## C.3 Enterprise App Dependencies

### C.3.1 Emulsion SCADA — Backend

*(From `enterprise_apps/emulsion_scada/backend/package.json`)*

| Package | Version | Purpose |
|---|---|---|
| express | *(ver)* | HTTP server |
| ws | *(ver)* | WebSocket server |
| *(more)* | | |

### C.3.2 Emulsion SCADA — Frontend

*(From `enterprise_apps/emulsion_scada/frontend/package.json`)*

| Package | Version | Purpose |
|---|---|---|
| react | *(ver)* | UI framework |
| *(more)* | | |

### C.3.3 MES Nexus

*(Similarly list dependencies)*

### C.3.4 Neural Color Engine

| Package | Version | Purpose |
|---|---|---|
| @tensorflow/tfjs | *(ver)* | ML framework |
| *(more)* | | |

### C.3.5 Plant Designer (Vite)

| Package | Version | Purpose |
|---|---|---|
| vite | *(ver)* | Build tool |
| react | *(ver)* | UI framework |
| *(more)* | | |

### C.3.6 Gateway Server

| Package | Version | Purpose |
|---|---|---|
| *(list from gateway/package.json)* | | |

---

## C.4 Browser Compatibility

| Browser | Version Tested | SCADA | MES | Color Engine | Simulations |
|---|---|---|---|---|---|
| Chrome | *(ver)* | ✅ | ✅ | ✅ | ✅ |
| Firefox | *(ver)* | ✅ | ✅ | ✅ | ✅ |
| Edge | *(ver)* | ✅ | ✅ | ✅ | ✅ |
| Safari | *(ver)* | ⚠️ | ⚠️ | ✅ | ✅ |
| Mobile Chrome | *(ver)* | ✅ | ✅ | ✅ | ✅ |

---

## C.5 Network Requirements

| Component | Port | Protocol | Notes |
|---|---|---|---|
| Root Portal | 3000 | HTTP | Static file server |
| SCADA Backend | *(port)* | HTTP + WS | WebSocket on same port |
| MES Backend | *(port)* | HTTP | REST API |
| Neural Color Backend | *(port)* | HTTP | REST API |
| Gateway | *(port)* | HTTP | Reverse proxy |

---

## C.6 File System Summary

| Folder | Files | Total Size | Description |
|---|---|---|---|
| `enterprise_apps/` | *(count)* | *(MB)* | 3 full-stack apps |
| `projects/` | *(count)* | *(MB)* | 9 simulation tools |
| `research_projects/` | *(count)* | *(MB)* | 7 research/AI projects |
| `docs/` | *(count)* | *(MB)* | Architecture & security docs |
| `INTERNSHIP_REPORT/` | *(count)* | *(MB)* | This report folder |
| `gateway/` | *(count)* | *(MB)* | API gateway |
| `css/` | 1 | *(KB)* | Global styles |
| **Total (excl. node_modules)** | | ***(total MB)*** | |

---

*(Fill in actual values by running `Get-ChildItem -Recurse | Measure-Object -Property Length -Sum`)*
