const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const healthRoutes = require('./modules/health/health.routes');
const userRoutes = require('./modules/user/user.routes');

const notFound = require('./middleware/notFound.middleware');
const errorHandler = require('./middleware/error.middleware');

const app = express();

/* ---------- Global Middleware ---------- */

app.use(helmet());

app.use(
  cors({
    origin: 'http://localhost:3000', // frontend URL
    credentials: true, // REQUIRED for cookies
  }),
);

app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

/* ---------- Routes ---------- */

app.use('/api/users', userRoutes);
app.use('/health', healthRoutes);

/* ---------- 404 Handler ---------- */
/* Must come AFTER all routes */
app.use(notFound);

/* ---------- Central Error Handler ---------- */
/* Must be LAST middleware */
app.use(errorHandler);

module.exports = app;
