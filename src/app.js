const express = require('express');
const { securityMiddleware } = require('./middleware/security.middleware');
const { notFound, errorHandler } = require('./middleware/error.middleware');
const authRoutes = require('./routes/auth.routes');
const scanRoutes = require('./routes/scan.routes');
const reportRoutes = require('./routes/report.routes');

function buildApp() {
  const app = express();

  securityMiddleware(app);

  app.get('/health', (req, res) => {
    res.json({ ok: true });
  });

  app.use('/auth', authRoutes);
  app.use('/scan', scanRoutes);
  app.use('/reports', reportRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = {
  buildApp
};
