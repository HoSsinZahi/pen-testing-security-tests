const bcrypt = require('bcryptjs');
const { clearUsers, findByEmail } = require('../../src/storage/users.store');
const { register, login } = require('../../src/services/auth.service');

describe('auth.service', () => {
  beforeEach(() => {
    clearUsers();
  });

  test('registration hashes password', async () => {
    await register({ email: 'alice@example.com', password: 'StrongPass123' });
    const user = findByEmail('alice@example.com');
    expect(user.passwordHash).not.toBe('StrongPass123');
    expect(await bcrypt.compare('StrongPass123', user.passwordHash)).toBe(true);
  });

  test('duplicate email rejection', async () => {
    await register({ email: 'alice@example.com', password: 'StrongPass123' });
    await expect(register({ email: 'alice@example.com', password: 'StrongPass123' })).rejects.toMatchObject({
      statusCode: 409
    });
  });

  test('weak password rejection', async () => {
    await expect(register({ email: 'alice@example.com', password: 'weak' })).rejects.toMatchObject({
      statusCode: 400
    });
  });

  test('login returns JWT', async () => {
    await register({ email: 'alice@example.com', password: 'StrongPass123' });
    const result = await login({ email: 'alice@example.com', password: 'StrongPass123' });
    expect(result.token).toEqual(expect.any(String));
  });

  test('invalid login rejection', async () => {
    await register({ email: 'alice@example.com', password: 'StrongPass123' });
    await expect(login({ email: 'alice@example.com', password: 'WrongPass123' })).rejects.toMatchObject({
      statusCode: 401
    });
  });
});
