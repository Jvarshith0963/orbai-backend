import dotenv from 'dotenv';
import app from './app.js';
import env from './config/env.js';
import logger from './config/logger.js';

dotenv.config();

const PORT = env.PORT || process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`🚀 Server running in ${env.NODE_ENV} mode on port ${PORT}`);
});
