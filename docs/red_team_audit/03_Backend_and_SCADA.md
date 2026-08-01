# Backend & SCADA Systems Audit: SpectraChromatix

**CLASSIFICATION:** Siemens-Grade Red Team Audit Report
**SUBJECT:** Emulsion SCADA Backend and State Management Vulnerabilities

## 1. Executive Summary
The backend for the SCADA subsystem (`emulsion_scada/backend/server.js`) is highly immature. It mixes business logic, simulation logic, and database operations into a single file. Furthermore, its state management and data persistence strategies are inadequate for industrial use.

## 2. Architecture & Data Integrity Failures

> [!CAUTION]
> **In-Memory State Volatility**
> The entire plant state is stored in a mutable Javascript object (`let plantState = {...}`). If the Node.js process restarts, all current process variables, integral windup values, and flow targets are instantly lost. 

### 2.1 Database Choice and Location
- **Finding:** The system uses SQLite (`scada.db`) stored directly in the backend directory. While SQLite is acceptable for edge devices, it is not scalable for a central SCADA historian handling high-frequency telemetry across a whole plant.
- **Siemens Standard:** Industrial telemetry requires Time-Series Databases (TSDB) like InfluxDB, TimescaleDB, or proprietary historians (e.g., OSIsoft PI).

### 2.2 Simulation Logic in the API Layer
- **Finding:** The actual control loop (PID calculation) and physical noise simulation (`setInterval(..., 100)`) are running directly in the main thread of the Express API server. 
- **Siemens Standard:** API servers must be stateless. Real-time control loops must execute on dedicated Programmable Logic Controllers (PLCs) or hard-real-time runtimes (e.g., CODESYS). At minimum, the simulation should run in a separate, isolated worker process.

### 2.3 Insufficient Logging & Auditing
- **Finding:** Telemetry is only logged every 5 seconds. In a chemical plant, a 5-second blind spot during an exothermic transient state is catastrophic. Furthermore, there is no audit trail of *who* changed a setpoint, only that it changed.
- **Siemens Standard:** Sub-second telemetry logging to a TSDB, coupled with strict audit logs (21 CFR Part 11 compliance) tracking user IDs, timestamps, and previous/new values for every setpoint change.

## 3. Required Improvements (Path to Production)
1. **Migrate to a Time-Series Database:** Replace SQLite with TimescaleDB or InfluxDB for telemetry.
2. **Stateless Backend:** Move the PID and physics simulation out of the Express server. The backend should only read from the database and publish commands to a message broker.
3. **Audit Trails:** Implement comprehensive logging for all `/api/recipe` and `/api/toggle` mutations.
4. **Input Validation:** Implement strict schema validation (e.g., Zod or Joi) on all API endpoints to prevent injection or out-of-bounds setpoints (e.g., negative flow rates).
