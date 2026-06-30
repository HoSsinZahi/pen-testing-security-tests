const request = require('supertest');
const app = require('../../src/server');
const { clearUsers } = require('../../src/storage/users.store');

describe('auth routes', () => {
  beforeEach(() => {
    clearUsers();
  });

  test('register hashes password and omits password hash', async () => {
    const response = await request(app)
      .post('/auth/register')
      .send({ email: 'alice@example.com', password: 'StrongPass123' });

    expect(response.status).toBe(201);
    expect(response.body.user.passwordHash).toBeUndefined();
  });

  test('duplicate email rejection', async () => {
    await request(app).post('/auth/register').send({ email: 'alice@example.com', password: 'StrongPass123' });
    const response = await request(app)
      .post('/auth/register')
      .send({ email: 'alice@example.com', password: 'StrongPass123' });

    expect(response.status).toBe(409);
  });

  test('weak password rejection', async () => {
    const response = await request(app)
      .post('/auth/register')
      .send({ email: 'alice@example.com', password: 'weak' });

    expect(response.status).toBe(400);
  });

  test('login returns JWT', async () => {
    await request(app).post('/auth/register').send({ email: 'alice@example.com', password: 'StrongPass123' });
    const response = await request(app)
      .post('/auth/login')
      .send({ email: 'alice@example.com', password: 'StrongPass123' });

    expect(response.status).toBe(200);
    expect(response.body.token).toEqual(expect.any(String));
  });

  test('invalid login rejection', async () => {
    await request(app).post('/auth/register').send({ email: 'alice@example.com', password: 'StrongPass123' });
    const response = await request(app)
      .post('/auth/login')
      .send({ email: 'alice@example.com', password: 'WrongPass123' });

    expect(response.status).toBe(401);
  });
});
