const ErrorResponse = (res, statusCode = 500, data, message = 'Error') => {
  return res.status(statusCode).json({
    statusCode,
    message,
    data,
  });
};

module.exports = ErrorResponse;
