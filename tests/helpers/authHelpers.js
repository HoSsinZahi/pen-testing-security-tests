const request = require('supertest');
const app = require('../../src/server');

async function createTestUser(overrides = {}) {
  const user = {
    email: overrides.email || `user-${Date.now()}@example.com`,
    password: overrides.password || 'StrongPass123'
  };

  await request(app).post('/auth/register').send(user);
  return user;
}

async function loginTestUser(user) {
  const response = await request(app).post('/auth/login').send(user);
  return response.body.token;
}

function authHeader(token) {
  return { Authorization: `Bearer ${token}` };
}

module.exports = {
  authHeader,
  createTestUser,
  loginTestUser
};
