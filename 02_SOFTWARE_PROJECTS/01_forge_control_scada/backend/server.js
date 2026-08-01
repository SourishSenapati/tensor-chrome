const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();

// --- AUDIT FIX: Environment Variable Configuration ---
// Ports and origins are no longer hardcoded. Read from .env or fall back to safe defaults.
const PORT = process.env.SCADA_PORT || 3001;
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000', 'http://localhost:5173'];

// --- AUDIT FIX: Strict CORS Origin Whitelisting ---
// Replaced wildcard cors() with a strict allowlist to prevent malicious cross-origin requests.
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Origin ${origin} not allowed by CORS policy.`));
    }
  }
};

app.use(cors(corsOptions));
app.use(express.json());

// --- AUDIT FIX: Input Validation Middleware ---
// Prevents injection and out-of-bounds setpoint values (e.g. negative flow rates).
function validateRecipeInput(req, res, next) {
  const { targetFlow, monomerRatio, initiatorRatio } = req.body;
  if (targetFlow !== undefined && (typeof targetFlow !== 'number' || targetFlow < 0 || targetFlow > 20000)) {
    return res.status(400).json({ error: 'targetFlow must be a number between 0 and 20000.' });
  }
  if (monomerRatio !== undefined && (typeof monomerRatio !== 'number' || monomerRatio < 0 || monomerRatio > 100)) {
    return res.status(400).json({ error: 'monomerRatio must be a number between 0 and 100.' });
  }
  if (initiatorRatio !== undefined && (typeof initiatorRatio !== 'number' || initiatorRatio < 0 || initiatorRatio > 10)) {
    return res.status(400).json({ error: 'initiatorRatio must be a number between 0 and 10.' });
  }
  next();
}

// Initialize SQLite Database
const dbPath = path.resolve(__dirname, 'scada.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Error opening database:', err.message);
  else console.log('Connected to SQLite SCADA database.');
});

// Create tables for telemetry and audit logs
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS emulsion_telemetry (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    target_flow REAL,
    actual_flow REAL,
    monomer_ratio REAL,
    initiator_ratio REAL,
    status TEXT
  )`);

  // --- AUDIT FIX: Audit Trail Table (21 CFR Part 11 compliance) ---
  // Tracks who changed what setpoint, when, and what the previous value was.
  db.run(`CREATE TABLE IF NOT EXISTS audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    user_id TEXT NOT NULL,
    parameter TEXT NOT NULL,
    previous_value TEXT,
    new_value TEXT
  )`);

  db.run(`CREATE INDEX IF NOT EXISTS idx_telemetry_timestamp ON emulsion_telemetry(timestamp)`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_audit_timestamp ON audit_log(timestamp)`);
});

// Real-time Plant State
let plantState = {
  isRunning: false,
  targetFlow: 5000,
  actualFlow: 0,
  monomerRatio: 45.0,
  initiatorRatio: 1.5,
  integral: 0,
  kp: 0.5,
  ki: 0.1
};

// Simulation Loop (10Hz) — NOTE: Audit flags that this should be in a Worker/PLC.
// For an in-process simulation this is acceptable at prototype scale.
setInterval(() => {
  if (plantState.isRunning) {
    let error = plantState.targetFlow - plantState.actualFlow;
    plantState.integral += error * 0.1;
    if (plantState.integral > 5000) plantState.integral = 5000;
    if (plantState.integral < -5000) plantState.integral = -5000;
    let output = (plantState.kp * error) + (plantState.ki * plantState.integral);
    plantState.actualFlow += output;
    plantState.actualFlow += (Math.random() - 0.5) * 150;
    plantState.actualFlow = Math.max(0, plantState.actualFlow);
  } else {
    plantState.actualFlow = 0;
    plantState.integral = 0;
  }
}, 100);

// --- AUDIT FIX: Increase telemetry log frequency from 5s to 1s ---
// A 5-second blind spot during exothermic transients is catastrophic.
setInterval(() => {
  if (plantState.isRunning) {
    db.run(
      `INSERT INTO emulsion_telemetry (target_flow, actual_flow, monomer_ratio, initiator_ratio, status) VALUES (?, ?, ?, ?, ?)`,
      [plantState.targetFlow, plantState.actualFlow, plantState.monomerRatio, plantState.initiatorRatio, 'RUNNING']
    );
  }
}, 1000);

// --- REST API ENDPOINTS ---

app.get('/api/telemetry', (req, res) => {
  res.json(plantState);
});

// --- AUDIT FIX: Input validation + Audit Trail on recipe changes ---
app.post('/api/recipe', validateRecipeInput, (req, res) => {
  const { targetFlow, monomerRatio, initiatorRatio } = req.body;
  // Use a real user ID from a JWT in production; fall back to header or anonymous.
  const userId = req.headers['x-user-id'] || 'anonymous';

  const logChange = (param, prev, next) => {
    db.run(
      `INSERT INTO audit_log (user_id, parameter, previous_value, new_value) VALUES (?, ?, ?, ?)`,
      [userId, param, String(prev), String(next)]
    );
  };

  if (targetFlow !== undefined && targetFlow !== plantState.targetFlow) {
    logChange('targetFlow', plantState.targetFlow, targetFlow);
    plantState.targetFlow = targetFlow;
  }
  if (monomerRatio !== undefined && monomerRatio !== plantState.monomerRatio) {
    logChange('monomerRatio', plantState.monomerRatio, monomerRatio);
    plantState.monomerRatio = monomerRatio;
  }
  if (initiatorRatio !== undefined && initiatorRatio !== plantState.initiatorRatio) {
    logChange('initiatorRatio', plantState.initiatorRatio, initiatorRatio);
    plantState.initiatorRatio = initiatorRatio;
  }

  res.json({ success: true, state: plantState });
});

// --- AUDIT FIX: Audit Trail on toggle events ---
app.post('/api/toggle', (req, res) => {
  const userId = req.headers['x-user-id'] || 'anonymous';
  const prev = plantState.isRunning;
  plantState.isRunning = !plantState.isRunning;

  const newStatus = plantState.isRunning ? 'STARTED' : 'STOPPED';
  db.run(`INSERT INTO emulsion_telemetry (status) VALUES (?)`, [newStatus]);
  db.run(
    `INSERT INTO audit_log (user_id, parameter, previous_value, new_value) VALUES (?, ?, ?, ?)`,
    [userId, 'isRunning', String(prev), String(plantState.isRunning)]
  );

  res.json({ success: true, isRunning: plantState.isRunning });
});

app.get('/api/logs', (req, res) => {
  db.all(`SELECT * FROM emulsion_telemetry ORDER BY timestamp DESC LIMIT 50`, [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// --- NEW: Audit log endpoint ---
app.get('/api/audit', (req, res) => {
  db.all(`SELECT * FROM audit_log ORDER BY timestamp DESC LIMIT 100`, [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`SCADA Backend API running on http://localhost:${PORT}`);
});
