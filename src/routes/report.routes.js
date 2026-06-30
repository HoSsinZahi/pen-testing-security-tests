const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const { getUserReport, listUserReports } = require('../services/report.service');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const reports = listUserReports(req.user.id);
  res.json({ reports });
});

router.get('/:id', requireAuth, (req, res, next) => {
  try {
    const report = getUserReport(req.user.id, req.params.id);
    res.json({ report });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
