const AppError = require('../utils/app-error');
const config = require('../config');

function ensureObject(payload, message = 'Malformed payload') {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new AppError(400, message);
  }
}

function ensureString(value, fieldName, { required = true, minLength = 1, maxLength = config.maxStringLength } = {}) {
  if (value === undefined || value === null || value === '') {
    if (required) {
      throw new AppError(400, `${fieldName} is required`);
    }
    return '';
  }

  if (typeof value !== 'string') {
    throw new AppError(400, `${fieldName} must be a string`);
  }

  const trimmed = value.trim();
  if (trimmed.length < minLength) {
    throw new AppError(400, `${fieldName} is too short`);
  }
  if (trimmed.length > maxLength) {
    throw new AppError(400, `${fieldName} is too long`);
  }
  return trimmed;
}

function ensureBoolean(value, fieldName) {
  if (typeof value !== 'boolean') {
    throw new AppError(400, `${fieldName} must be a boolean`);
  }
  return value;
}

function ensureArray(value, fieldName, maxLength) {
  if (!Array.isArray(value)) {
    throw new AppError(400, `${fieldName} must be an array`);
  }
  if (value.length > maxLength) {
    throw new AppError(400, `${fieldName} has too many items`);
  }
  return value;
}

function validateEmail(email) {
  const normalized = ensureString(email, 'email', { maxLength: config.maxStringLength });
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(normalized)) {
    throw new AppError(400, 'email must be valid');
  }
  return normalized.toLowerCase();
}

function validatePassword(password) {
  const normalized = ensureString(password, 'password', { minLength: config.passwordMinLength, maxLength: 256 });
  if (normalized.length < config.passwordMinLength) {
    throw new AppError(400, `password must be at least ${config.passwordMinLength} characters`);
  }
  if (!/[a-z]/.test(normalized) || !/[A-Z]/.test(normalized) || !/[0-9]/.test(normalized)) {
    throw new AppError(400, 'password must include upper, lower, and numeric characters');
  }
  return normalized;
}

function validateRegisterPayload(payload) {
  ensureObject(payload);
  const email = validateEmail(payload.email);
  const password = validatePassword(payload.password);
  return { email, password };
}

function validateLoginPayload(payload) {
  ensureObject(payload);
  const email = validateEmail(payload.email);
  const password = ensureString(payload.password, 'password', { minLength: 1, maxLength: 256 });
  return { email, password };
}

function validateScanProfile(payload) {
  ensureObject(payload);
  const applicationName = ensureString(payload.applicationName, 'applicationName', {
    minLength: 1,
    maxLength: config.maxStringLength
  });

  if (payload.notes !== undefined) {
    ensureString(payload.notes, 'notes', { required: false, maxLength: config.maxLongStringLength });
  }

  if (payload.forms !== undefined) {
    ensureArray(payload.forms, 'forms', config.maxForms);
  }

  if (payload.endpoints !== undefined) {
    ensureArray(payload.endpoints, 'endpoints', config.maxEndpoints);
  }

  const safeBooleanFields = [
    ['authentication', 'enabled'],
    ['passwordPolicy', 'enabled'],
    ['rateLimiting', 'enabled'],
    ['securityHeaders', 'enabled'],
    ['securityHeaders', 'exposedTechnologyHeader'],
    ['inputValidation', 'enabled'],
    ['csrfProtection', 'enabled'],
    ['auditLogging', 'enabled'],
    ['transport', 'https']
  ];

  safeBooleanFields.forEach(([parent, key]) => {
    if (payload[parent] !== undefined) {
      const parentValue = payload[parent];
      if (!parentValue || typeof parentValue !== 'object' || Array.isArray(parentValue)) {
        throw new AppError(400, `${parent} must be an object`);
      }
      if (parentValue[key] !== undefined) {
        ensureBoolean(parentValue[key], `${parent}.${key}`);
      }
    }
  });

  return payload;
}

module.exports = {
  ensureArray,
  ensureBoolean,
  ensureObject,
  ensureString,
  validateEmail,
  validateLoginPayload,
  validatePassword,
  validateRegisterPayload,
  validateScanProfile
};
