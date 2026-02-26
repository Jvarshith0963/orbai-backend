const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const pinoHttp = require('pino-http');

const logger = require('./config/logger');
const requestIdMiddleware = require('./middleware/requestId');
const requestLogger = require('./middleware/requestLogger');

const healthRoutes = require('./modules/health/health.routes');
const userRoutes = require('./modules/user/user.routes');

const notFound = require('./middleware/notFound.middleware');
const errorHandler = require('./middleware/error.middleware');

const app = express();

/* ---------- Core Middleware (ORDER MATTERS) ---------- */

// 1️⃣ Attach Pino to req.log
app.use(pinoHttp({ logger }));

// 2️⃣ Generate unique request ID
app.use(requestIdMiddleware);

// 3️⃣ Security middleware
app.use(helmet());

// 4️⃣ CORS
app.use(
  cors({
    origin: 'http://localhost:3000',
    credentials: true,
  }),
);

// 5️⃣ Body parser
app.use(express.json());

// 6️⃣ Cookies
app.use(cookieParser());

// 7️⃣ Structured request logger (after everything above)
app.use(requestLogger);

/* ---------- Routes ---------- */

app.use('/api/users', userRoutes);
app.use('/health', healthRoutes);

/* ---------- 404 Handler ---------- */

app.use(notFound);

/* ---------- Central Error Handler ---------- */

app.use(errorHandler);

module.exports = app;
