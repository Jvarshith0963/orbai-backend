const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  try {
    let token;

    const authHeader = req.headers.authorization;

    // 1️⃣ Extract Bearer token
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    if (!token) {
      req.log?.warn(
        { ip: req.ip, path: req.originalUrl },
        'Unauthorized access: Token missing',
      );

      return res.status(401).json({
        success: false,
        message: 'Not authorized, token missing',
      });
    }

    if (!process.env.JWT_ACCESS_SECRET) {
      throw new Error('JWT_ACCESS_SECRET is not defined');
    }

    // 2️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // 3️⃣ Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    req.log?.warn(
      { ip: req.ip, path: req.originalUrl, error: error.message },
      'Unauthorized access: Invalid or expired token',
    );

    return res.status(401).json({
      success: false,
      message: 'Not authorized, invalid or expired token',
    });
  }
};

module.exports = protect;
