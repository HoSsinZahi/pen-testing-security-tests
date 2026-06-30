const AppError = require('../utils/app-error');

function notFound(req, res, next) {
  next(new AppError(404, 'Not found'));
}

function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal server error';
  const body = { error: message };

  if (error.details) {
    body.details = error.details;
  }

  res.status(statusCode).json(body);
}

module.exports = {
  errorHandler,
  notFound
};
