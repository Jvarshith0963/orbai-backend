const logger = require('../config/logger');

const errorHandler = (err, req, res, _next) => {
  logger.error(
    {
      requestId: req.requestId,
      message: err.message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    },
    'Unhandled error',
  );

  res.status(err.statusCode || 500).json({
    success: false,
    message: 'Internal Server Error',
  });
};

module.exports = errorHandler;
