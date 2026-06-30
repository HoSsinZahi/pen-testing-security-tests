function buildSecureProfile() {
  return {
    applicationName: 'Secure Demo App',
    authentication: { enabled: true },
    passwordPolicy: { enabled: true },
    rateLimiting: { enabled: true },
    securityHeaders: { enabled: true, exposedTechnologyHeader: false },
    inputValidation: { enabled: true },
    csrfProtection: { enabled: true },
    auditLogging: { enabled: true },
    transport: { https: true },
    forms: ['login'],
    endpoints: ['/login']
  };
}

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

module.exports = {
  buildSecureProfile,
  buildVulnerableProfile
};
