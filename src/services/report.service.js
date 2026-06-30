const { createReport, findById, findByUserId } = require('../storage/reports.store');
const AppError = require('../utils/app-error');

function storeReport({ userId, applicationName, profile, findings, totalScore, riskLevel }) {
  return createReport({
    userId,
    applicationName,
    profile,
    findings,
    findingsCount: findings.length,
    totalScore,
    riskLevel,
    summary: {
      applicationName,
      findingsCount: findings.length,
      totalScore,
      riskLevel
    }
  });
}

function listUserReports(userId) {
  return findByUserId(userId).map((report) => ({
    id: report.id,
    applicationName: report.applicationName,
    findingsCount: report.findingsCount,
    totalScore: report.totalScore,
    riskLevel: report.riskLevel,
    createdAt: report.createdAt
  }));
}

function getUserReport(userId, reportId) {
  const report = findById(reportId);
  if (!report) {
    throw new AppError(404, 'Report not found');
  }
  if (report.userId !== userId) {
    throw new AppError(403, 'Forbidden');
  }
  return report;
}

module.exports = {
  getUserReport,
  listUserReports,
  storeReport
};
