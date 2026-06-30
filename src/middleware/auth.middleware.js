const AppError = require('../utils/app-error');
const { verifyToken } = require('../services/token.service');
const { findById } = require('../storage/users.store');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(new AppError(401, 'Missing token'));
  }

  try {
    const payload = verifyToken(token);
    const user = findById(payload.sub);
    if (!user) {
      return next(new AppError(401, 'Invalid token'));
    }

    req.user = {
      id: user.id,
      email: user.email
    };
    return next();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  requireAuth
};
