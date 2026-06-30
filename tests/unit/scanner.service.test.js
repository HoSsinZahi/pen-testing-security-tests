const { scanProfile } = require('../../src/services/scanner.service');
const { buildSecureProfile, buildVulnerableProfile } = require('../helpers/testData');

describe('scanner.service', () => {
  test('returns zero findings for secure profile', () => {
    const result = scanProfile(buildSecureProfile());
    expect(result.findings).toHaveLength(0);
  });

  test('detects missing authentication', () => {
    const result = scanProfile(buildVulnerableProfile());
    expect(result.findings.some((finding) => finding.title === 'Authentication is missing')).toBe(true);
  });

  test('detects weak password policy', () => {
    const result = scanProfile(buildVulnerableProfile());
    expect(result.findings.some((finding) => finding.title === 'Weak password policy')).toBe(true);
  });

  test('detects missing rate limiting', () => {
    const result = scanProfile(buildVulnerableProfile());
    expect(result.findings.some((finding) => finding.title === 'Rate limiting is missing')).toBe(true);
  });

  test('detects missing CSRF protection', () => {
    const result = scanProfile(buildVulnerableProfile());
    expect(result.findings.some((finding) => finding.title === 'CSRF protection is missing')).toBe(true);
  });

  test('detects exposed technology header', () => {
    const result = scanProfile(buildVulnerableProfile());
    expect(result.findings.some((finding) => finding.title === 'Technology header is exposed')).toBe(true);
  });
});
