const bcrypt = require('bcrypt');

const SALT_ROUNDS = 12; // >= 10 as required

/**
 * Hash plain text password
 */
const hashPassword = async (plainPassword) => {
  if (!plainPassword) {
    throw new Error('Password is required');
  }

  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(plainPassword, salt);
};

/**
 * Compare plain password with hashed password
 */
const comparePassword = async (plainPassword, hashedPassword) => {
  if (!plainPassword || !hashedPassword) {
    throw new Error('Both passwords are required for comparison');
  }

  return bcrypt.compare(plainPassword, hashedPassword);
};

module.exports = {
  hashPassword,
  comparePassword,
};
