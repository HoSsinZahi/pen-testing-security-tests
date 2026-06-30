const { signToken, verifyToken } = require('../../src/services/token.service');

describe('token.service', () => {
  test('signs and verifies a token', () => {
    const token = signToken({ id: 'user-1', email: 'user@example.com' });
    const payload = verifyToken(token);
    expect(payload.sub).toBe('user-1');
    expect(payload.email).toBe('user@example.com');
  });
});
