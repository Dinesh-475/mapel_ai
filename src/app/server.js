require('dotenv/config');

const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const { initDatabase, getDb } = require('../core/db');
const { FEATURES } = require('../registry/features.config');

const SHARED_DIR = path.resolve(__dirname, '../shared');

function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // Initialize SQLite database & core migrations
  initDatabase();

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    let dbStatus = 'disconnected';
    try {
      const row = getDb().prepare('SELECT 1 AS ok').get();
      if (row && row.ok === 1) dbStatus = 'connected';
    } catch {
      dbStatus = 'error';
    }

    res.status(dbStatus === 'connected' ? 200 : 503).json({
      status: dbStatus === 'connected' ? 'ok' : 'degraded',
      service: 'maple-ai-studio',
      db: dbStatus,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  });

  // Serve shared frontend resources
  if (fs.existsSync(SHARED_DIR)) {
    app.use('/shared', express.static(SHARED_DIR));
  }

  // Mount enabled feature directories and future API routers
  for (const feature of FEATURES) {
    if (!feature.enabled || !fs.existsSync(feature.dir)) continue;

    app.use(`/features/${feature.key}`, express.static(feature.dir));

    const routerPath = path.join(feature.dir, 'api', 'index.js');
    if (fs.existsSync(routerPath)) {
      const router = require(routerPath);
      app.use(`/api/${feature.key}`, router);
    }
  }

  return app;
}

function startServer(port = Number(process.env.PORT) || 3005) {
  const app = createApp();
  return app.listen(port, () => {
    console.log(`MAPLE AI server listening on http://localhost:${port}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = { createApp, startServer };
