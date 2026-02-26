const logger = require('../config/logger');

const requestLogger = (req, res, next) => {
  const start = process.hrtime();

  res.on('finish', () => {
    const diff = process.hrtime(start);
    const duration = (diff[0] * 1e3 + diff[1] / 1e6).toFixed(2);

    logger.info(
      {
        requestId: req.requestId,
        method: req.method,
        route: req.originalUrl,
        status: res.statusCode,
        duration: `${duration} ms`,
      },
      'HTTP Request',
    );
  });

  next();
};

module.exports = requestLogger;
