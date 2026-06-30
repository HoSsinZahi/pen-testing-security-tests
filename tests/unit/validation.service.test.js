const {
  validateRegisterPayload,
  validateLoginPayload,
  validateScanProfile
} = require('../../src/services/validation.service');

describe('validation.service', () => {
  test('rejects malformed payload', () => {
    expect(() => validateRegisterPayload(null)).toThrow('Malformed payload');
  });

  test('rejects oversized application name', () => {
    expect(() =>
      validateScanProfile({
        applicationName: 'a'.repeat(121),
        authentication: { enabled: true },
        passwordPolicy: { enabled: true },
        rateLimiting: { enabled: true },
        securityHeaders: { enabled: true, exposedTechnologyHeader: false },
        inputValidation: { enabled: true },
        csrfProtection: { enabled: true },
        auditLogging: { enabled: true },
        transport: { https: true }
      })
    ).toThrow('applicationName is too long');
  });

  test('rejects too many forms', () => {
    expect(() =>
      validateScanProfile({
        applicationName: 'App',
        forms: Array.from({ length: 21 }, (_, index) => `form-${index}`)
      })
    ).toThrow('forms has too many items');
  });

  test('accepts valid register payload', () => {
    expect(validateRegisterPayload({ email: 'alice@example.com', password: 'StrongPass123' })).toMatchObject({
      email: 'alice@example.com'
    });
  });

  test('accepts valid login payload', () => {
    expect(validateLoginPayload({ email: 'alice@example.com', password: 'StrongPass123' })).toMatchObject({
      email: 'alice@example.com'
    });
  });
});
