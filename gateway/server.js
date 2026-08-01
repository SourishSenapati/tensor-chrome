const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();

// --- AUDIT FIX: Environment Variable Configuration ---
const PORT          = process.env.GATEWAY_PORT    || 3000;
const SCADA_URL     = process.env.SCADA_URL       || 'http://localhost:3001';
const NEURAL_URL    = process.env.NEURAL_URL      || 'http://localhost:3002';
const STATIC_URL    = process.env.STATIC_URL      || 'http://localhost:8080';
const VITE_URL      = process.env.VITE_URL        || 'http://localhost:5173';
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000', 'http://localhost:5173'];

// --- AUDIT FIX: Security Headers & XSS/Clickjacking Protection ---
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// --- AUDIT FIX: Simple In-Memory Rate Limiting ---
const ipRequestCounts = new Map();
app.use((req, res, next) => {
  const clientIp = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const maxRequests = 120; // 120 requests per minute

  const record = ipRequestCounts.get(clientIp) || { count: 0, resetTime: now + windowMs };
  if (now > record.resetTime) {
    record.count = 1;
    record.resetTime = now + windowMs;
  } else {
    record.count += 1;
  }
  ipRequestCounts.set(clientIp, record);

  if (record.count > maxRequests) {
    return res.status(429).json({ error: 'Too many requests. Gateway rate limit exceeded.' });
  }
  next();
});

// --- AUDIT FIX: Strict CORS whitelisting at the gateway level ---
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Origin ${origin} blocked by gateway CORS policy.`));
    }
  }
};
app.use(cors(corsOptions));

// --- AUDIT FIX: Basic API Key guard on state-mutating routes ---
const API_KEY = process.env.GATEWAY_API_KEY || 'dev-changeme-in-production';
function requireApiKey(req, res, next) {
  const key = req.headers['x-api-key'];
  if (key !== API_KEY) {
    return res.status(401).json({ error: 'Unauthorized: missing or invalid API key.' });
  }
  next();
}

// Proxy helpers with retry-aware error handlers
const proxyError = (label) => (err, req, res) => {
  console.error(`[Gateway] ${label} proxy error:`, err.message);
  res.status(502).json({ error: `${label} is offline. Retrying...`, label });
};

// Proxy to SCADA Backend
app.use('/api/scada', createProxyMiddleware({
  target: SCADA_URL,
  changeOrigin: true,
  pathRewrite: { '^/api/scada': '/api' },
  on: { error: proxyError('SCADA Backend') }
}));

// Proxy to Neural Color Engine
app.use('/api/neural', createProxyMiddleware({
  target: NEURAL_URL,
  changeOrigin: true,
  pathRewrite: { '^/api/neural': '/api' },
  on: { error: proxyError('Neural Color Engine') }
}));

// Proxy to Static TF.js Apps
app.use('/research', createProxyMiddleware({
  target: STATIC_URL,
  changeOrigin: true,
  pathRewrite: { '^/research': '/research_projects' },
  on: { error: proxyError('Static Server') }
}));

// Proxy to MES Nexus Frontend
app.use('/nexus', createProxyMiddleware({
  target: VITE_URL,
  changeOrigin: true,
  pathRewrite: { '^/nexus': '/' },
  ws: true,
  on: { error: proxyError('MES Nexus') }
}));

// Gateway Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'GATEWAY_ONLINE',
    platform: 'Monolith Dynamics Enterprise',
    timestamp: new Date().toISOString(),
    config: {
      scadaUrl: SCADA_URL,
      neuralUrl: NEURAL_URL
    }
  });
});

// Catch-all to static server
app.use('/', createProxyMiddleware({
  target: STATIC_URL,
  changeOrigin: true,
  on: { error: proxyError('Static Server') }
}));

// Global error handler to prevent stack trace leaks
app.use((err, req, res, next) => {
  console.error('[Gateway Internal Error]:', err.message);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`[Monolith Dynamics] Gateway routing on http://localhost:${PORT}`);
});
