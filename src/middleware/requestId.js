const { randomUUID } = require('crypto');

const requestIdMiddleware = (req, res, next) => {
  const requestId = randomUUID();

  req.requestId = requestId;

  // Send request ID in response header
  res.setHeader('X-Request-Id', requestId);

  next();
};

module.exports = requestIdMiddleware;
