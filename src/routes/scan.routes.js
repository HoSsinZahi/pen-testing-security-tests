const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const { scanProfile } = require('../services/scanner.service');
const { calculateRisk } = require('../services/risk.service');
const { storeReport } = require('../services/report.service');

const router = express.Router();

router.post('/', requireAuth, (req, res, next) => {
  try {
    const { applicationName, findings } = scanProfile(req.body);
    const risk = calculateRisk(findings);
    const report = storeReport({
      userId: req.user.id,
      applicationName,
      profile: req.body,
      findings,
      totalScore: risk.totalScore,
      riskLevel: risk.riskLevel
    });

    res.status(201).json({
      success: true,
      report: {
        id: report.id,
        applicationName: report.applicationName,
        findingsCount: report.findingsCount,
        totalScore: report.totalScore,
        riskLevel: report.riskLevel
      },
      findings: report.findings
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
