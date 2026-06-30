const { randomUUID } = require('crypto');

const reports = [];

function clearReports() {
  reports.length = 0;
}

function createReport(report) {
  const stored = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...report
  };
  reports.push(stored);
  return stored;
}

function findById(id) {
  return reports.find((report) => report.id === id) || null;
}

function findByUserId(userId) {
  return reports.filter((report) => report.userId === userId);
}

module.exports = {
  clearReports,
  createReport,
  findById,
  findByUserId
};
