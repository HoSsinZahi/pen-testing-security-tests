const jwt = require('jsonwebtoken');
const config = require('../config');
const AppError = require('../utils/app-error');

function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
}

function verifyToken(token) {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch (error) {
    throw new AppError(401, 'Invalid token');
  }
}

module.exports = {
  signToken,
  verifyToken
};
