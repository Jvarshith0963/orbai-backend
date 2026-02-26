require('dotenv').config();

const env = require('./config/env');
const app = require('./app');
const logger = require('./config/logger');
const PORT = process.env.PORT || 5000;

app.listen(env.PORT, () => {
  console.log(`Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
});
app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
});
