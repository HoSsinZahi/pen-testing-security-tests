const request = require('supertest');
const app = require('../../src/server');
const { clearUsers } = require('../../src/storage/users.store');
const { clearReports } = require('../../src/storage/reports.store');
const { buildSecureProfile, buildVulnerableProfile } = require('../helpers/testData');

async function registerAndLogin() {
  await request(app).post('/auth/register').send({ email: 'alice@example.com', password: 'StrongPass123' });
  const loginResponse = await request(app)
    .post('/auth/login')
    .send({ email: 'alice@example.com', password: 'StrongPass123' });
  return loginResponse.body.token;
}

describe('scan routes', () => {
  beforeEach(() => {
    clearUsers();
    clearReports();
  });

  test('JWT middleware rejects missing token', async () => {
    const response = await request(app).post('/scan').send(buildSecureProfile());
    expect(response.status).toBe(401);
  });

  test('protected scan works with valid token', async () => {
    const token = await registerAndLogin();
    const response = await request(app)
      .post('/scan')
      .set('Authorization', `Bearer ${token}`)
      .send(buildSecureProfile());

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
  });

  test('scanner returns findings for vulnerable profile', async () => {
    const token = await registerAndLogin();
    const response = await request(app)
      .post('/scan')
      .set('Authorization', `Bearer ${token}`)
      .send(buildVulnerableProfile());

    expect(response.status).toBe(201);
    expect(response.body.findings.length).toBeGreaterThan(0);
    expect(response.body.report.riskLevel).toBeDefined();
  });
});
