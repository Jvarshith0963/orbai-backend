const SuccessResponse = (res, statusCode = 200, data, message = 'Success') => {
  return res.status(statusCode).json({
    statusCode,
    message,
    data,
  });
};

module.exports = SuccessResponse;
