# OBSERVABILITY.md — Systems Observability & Telemetry

## Telemetry, Logging, & Metrics Standard

Every operational component within Monolith Dynamics emits structured telemetry for real-time monitoring and anomaly detection.

---

## 1. Observability Architecture

```
+-------------------------------------------------------------------+
|                   SCADA TELEMETRY INGESTION (10 Hz)              |
|        Motor Vibration | Reactor Temp | Water Pressure | RPM       |
+-------------------------------------------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|               Z-SCORE ANOMALY DETECTOR MODEL (ROC-AUC 0.9984)     |
+-------------------------------------------------------------------+
                                  |
            +---------------------+---------------------+
            |                                           |
            v                                           v
+-----------------------+                   +-----------------------+
|  HEALTH / METRICS API |                   |  STRUCTURED JSON LOGS |
|  /api/health (200 OK) |                   |  [Gateway Error Log]  |
+-----------------------+                   +-----------------------+
```

---

## 2. Structured Metric & Health Endpoints

- **Gateway Health Check**: `GET /api/health`
  ```json
  {
    "status": "GATEWAY_ONLINE",
    "platform": "Monolith Dynamics Enterprise",
    "timestamp": "2026-08-01T02:14:27.000Z",
    "config": { "scadaUrl": "http://localhost:3001", "neuralUrl": "http://localhost:3002" }
  }
  ```
- **SCADA Anomaly Detection Threshold**: $Z > 3.0$ triggers immediate visual control panel alarm.
- **Log Format**: ISO-8601 UTC timestamp, log level, trace ID, client IP, and structured JSON context.
