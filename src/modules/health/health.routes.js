const express = require('express');

const router = express.Router();

/**
 * Health Check Endpoint
 * Used for:
 * - Load balancers
 * - Kubernetes readiness probes
 * - Monitoring systems
 */
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: Date.now(),
    environment: process.env.NODE_ENV,
  });
});

module.exports = router;
