const helmet = require('helmet');
const express = require('express');
const config = require('../config');

function securityMiddleware(app) {
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(express.json({ limit: config.requestBodyLimit }));
}

module.exports = {
  securityMiddleware
};
