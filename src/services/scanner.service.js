const { randomUUID } = require('crypto');
const { validateScanProfile } = require('./validation.service');

function finding({ title, severity, category, evidence, recommendation }) {
  return {
    id: randomUUID(),
    title,
    severity,
    category,
    evidence,
    recommendation
  };
}

function scanProfile(profile) {
  const data = validateScanProfile(profile);
  const findings = [];

  const authEnabled = data.authentication && data.authentication.enabled === true;
  if (!authEnabled) {
    findings.push(
      finding({
        title: 'Authentication is missing',
        severity: 'high',
        category: 'authentication',
        evidence: 'authentication.enabled is false or absent',
        recommendation: 'Require authentication for protected operations.'
      })
    );
  }

  const passwordPolicyEnabled = data.passwordPolicy && data.passwordPolicy.enabled === true;
  if (!passwordPolicyEnabled) {
    findings.push(
      finding({
        title: 'Weak password policy',
        severity: 'medium',
        category: 'authentication',
        evidence: 'passwordPolicy.enabled is false or absent',
        recommendation: 'Enforce length, complexity, and breach-resistant password rules.'
      })
    );
  }

  const rateLimitingEnabled = data.rateLimiting && data.rateLimiting.enabled === true;
  if (!rateLimitingEnabled) {
    findings.push(
      finding({
        title: 'Rate limiting is missing',
        severity: 'medium',
        category: 'availability',
        evidence: 'rateLimiting.enabled is false or absent',
        recommendation: 'Add route and login rate limiting to slow abuse.'
      })
    );
  }

  const securityHeadersEnabled = data.securityHeaders && data.securityHeaders.enabled === true;
  if (!securityHeadersEnabled) {
    findings.push(
      finding({
        title: 'Security headers are missing',
        severity: 'medium',
        category: 'hardening',
        evidence: 'securityHeaders.enabled is false or absent',
        recommendation: 'Use a security header middleware such as helmet.'
      })
    );
  }

  const inputValidationEnabled = data.inputValidation && data.inputValidation.enabled === true;
  if (!inputValidationEnabled) {
    findings.push(
      finding({
        title: 'Input validation is missing',
        severity: 'high',
        category: 'input-security',
        evidence: 'inputValidation.enabled is false or absent',
        recommendation: 'Validate and reject malformed inputs at the boundary.'
      })
    );
  }

  const csrfEnabled = data.csrfProtection && data.csrfProtection.enabled === true;
  if (!csrfEnabled) {
    findings.push(
      finding({
        title: 'CSRF protection is missing',
        severity: 'medium',
        category: 'session-security',
        evidence: 'csrfProtection.enabled is false or absent',
        recommendation: 'Add CSRF protection for browser-based state-changing requests.'
      })
    );
  }

  const technologyHeaderExposed = data.securityHeaders && data.securityHeaders.exposedTechnologyHeader === true;
  if (technologyHeaderExposed) {
    findings.push(
      finding({
        title: 'Technology header is exposed',
        severity: 'low',
        category: 'hardening',
        evidence: 'securityHeaders.exposedTechnologyHeader is true',
        recommendation: 'Remove or mask framework and server technology headers.'
      })
    );
  }

  const auditLoggingEnabled = data.auditLogging && data.auditLogging.enabled === true;
  if (!auditLoggingEnabled) {
    findings.push(
      finding({
        title: 'Audit logging is missing',
        severity: 'medium',
        category: 'monitoring',
        evidence: 'auditLogging.enabled is false or absent',
        recommendation: 'Record authentication, authorization, and security events.'
      })
    );
  }

  const httpsEnabled = data.transport && data.transport.https === true;
  if (!httpsEnabled) {
    findings.push(
      finding({
        title: 'Insecure transport is allowed',
        severity: 'critical',
        category: 'transport',
        evidence: 'transport.https is false or absent',
        recommendation: 'Require HTTPS for all traffic and redirect HTTP.'
      })
    );
  }

  return {
    applicationName: data.applicationName,
    findings
  };
}

module.exports = {
  scanProfile
};
