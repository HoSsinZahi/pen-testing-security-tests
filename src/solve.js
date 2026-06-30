const { clearUsers } = require('./storage/users.store');
const { clearReports } = require('./storage/reports.store');
const { register, login } = require('./services/auth.service');
const { verifyToken } = require('./services/token.service');
const { scanProfile } = require('./services/scanner.service');
const { calculateRisk } = require('./services/risk.service');
const { storeReport } = require('./services/report.service');

function buildVulnerableProfile() {
  return {
    applicationName: 'Vulnerable Demo App',
    authentication: { enabled: false },
    passwordPolicy: { enabled: false },
    rateLimiting: { enabled: false },
    securityHeaders: { enabled: false, exposedTechnologyHeader: true },
    inputValidation: { enabled: false },
    csrfProtection: { enabled: false },
    auditLogging: { enabled: false },
    transport: { https: false },
    forms: ['login', 'register'],
    endpoints: ['/login', '/register']
  };
}

async function solve() {
  clearUsers();
  clearReports();

  const email = `solver-${Date.now()}@example.com`;
  const password = 'StrongPass123';

  const registered = await register({ email, password });
  const loginResult = await login({ email, password });
  const tokenPayload = verifyToken(loginResult.token);

  const profile = buildVulnerableProfile();
  const scanResult = scanProfile(profile);
  const risk = calculateRisk(scanResult.findings);
  const report = storeReport({
    userId: tokenPayload.sub,
    applicationName: scanResult.applicationName,
    profile,
    findings: scanResult.findings,
    totalScore: risk.totalScore,
    riskLevel: risk.riskLevel
  });

  return {
    success: true,
    user: registered.user,
    tokenVerified: true,
    reportSummary: report.summary,
    findingsCount: report.findingsCount,
    riskLevel: report.riskLevel
  };
}

module.exports = {
  solve
};
