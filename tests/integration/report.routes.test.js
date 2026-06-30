const request = require('supertest');
const app = require('../../src/server');
const { clearUsers } = require('../../src/storage/users.store');
const { clearReports } = require('../../src/storage/reports.store');
const { buildVulnerableProfile } = require('../helpers/testData');

async function registerAndLogin(email) {
  await request(app).post('/auth/register').send({ email, password: 'StrongPass123' });
  const loginResponse = await request(app)
    .post('/auth/login')
    .send({ email, password: 'StrongPass123' });
  return loginResponse.body.token;
}

async function createReportForUser(token) {
  const response = await request(app)
    .post('/scan')
    .set('Authorization', `Bearer ${token}`)
    .send(buildVulnerableProfile());
  return response.body.report.id;
}

describe('report routes', () => {
  beforeEach(() => {
    clearUsers();
    clearReports();
  });

  test('returns owned reports', async () => {
    const token = await registerAndLogin('alice@example.com');
    await createReportForUser(token);

    const response = await request(app).get('/reports').set('Authorization', `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.reports).toHaveLength(1);
  });

  test('returns one report if owned', async () => {
    const token = await registerAndLogin('alice@example.com');
    const reportId = await createReportForUser(token);

    const response = await request(app).get(`/reports/${reportId}`).set('Authorization', `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.report.id).toBe(reportId);
  });

  test('blocks access to another user report', async () => {
    const aliceToken = await registerAndLogin('alice@example.com');
    const reportId = await createReportForUser(aliceToken);
    const bobToken = await registerAndLogin('bob@example.com');

    const response = await request(app).get(`/reports/${reportId}`).set('Authorization', `Bearer ${bobToken}`);
    expect(response.status).toBe(403);
  });
});
