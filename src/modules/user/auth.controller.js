const User = require('../user/user.model'); // adjust path if needed
const { comparePassword } = require('../../utils/password.utils');
const {
  generateAccessToken,
  generateRefreshToken,
} = require('../../utils/token.utils');

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    //  Check user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    //  Check password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }
    req.log.info(
      {
        userId: User.id,
        email: User.email,
        ip: req.ip,
      },
      'User registered successfully',
    );

    //  Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    //  Send response
    return res.status(200).json({
      success: true,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginUser,
};
