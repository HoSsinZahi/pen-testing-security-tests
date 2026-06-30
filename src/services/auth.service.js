const bcrypt = require('bcryptjs');
const AppError = require('../utils/app-error');
const { createUser, findByEmail } = require('../storage/users.store');
const { validateRegisterPayload, validateLoginPayload } = require('./validation.service');
const { signToken } = require('./token.service');

async function register(payload) {
  const data = validateRegisterPayload(payload);
  if (findByEmail(data.email)) {
    throw new AppError(409, 'Email already registered');
  }

  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = createUser({
    email: data.email,
    passwordHash
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt
    }
  };
}

async function login(payload) {
  const data = validateLoginPayload(payload);
  const user = findByEmail(data.email);

  if (!user) {
    throw new AppError(401, 'Invalid credentials');
  }

  const valid = await bcrypt.compare(data.password, user.passwordHash);
  if (!valid) {
    throw new AppError(401, 'Invalid credentials');
  }

  return {
    token: signToken(user),
    user: {
      id: user.id,
      email: user.email
    }
  };
}

module.exports = {
  login,
  register
};
