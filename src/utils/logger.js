const winston = require('winston');

const isProd = process.env.NODE_ENV === 'production';

const transports = [new winston.transports.Console()];

if (isProd) {
  transports.push(
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),
  );

  transports.push(
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  );
}

const logger = winston.createLogger({
  level: isProd ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    isProd
      ? winston.format.json()
      : winston.format.combine(
          winston.format.colorize({ all: true }),
          winston.format.simple(),
        ),
  ),
  transports,
});

module.exports = logger;
