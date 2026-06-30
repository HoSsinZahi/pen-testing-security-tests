module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'development-only-secret-change-me',
  jwtExpiresIn: '1h',
  passwordMinLength: 8,
  maxStringLength: 120,
  maxLongStringLength: 500,
  maxForms: 20,
  maxEndpoints: 20,
  authRateLimitWindowMs: 15 * 60 * 1000,
  authRateLimitMax: 10,
  requestBodyLimit: '25kb'
};
