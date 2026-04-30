const express = require('express');
const axios = require('axios');
const router = express.Router();
const { authenticate } = require('../middleware/auth');

const PYTHON_SERVICE = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';

// Proxy analytics requests to Python service
router.get('/recommendations/:productId', async (req, res, next) => {
  try {
    const response = await axios.get(
      `${PYTHON_SERVICE}/api/recommendations/${req.params.productId}`
    );
    res.json(response.data);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }
    next(error);
  }
});

router.get('/performance', authenticate, async (req, res, next) => {
  try {
    const response = await axios.get(`${PYTHON_SERVICE}/api/analytics/performance`, {
      params: req.query,
    });
    res.json(response.data);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }
    next(error);
  }
});

router.get('/trends', async (req, res, next) => {
  try {
    const response = await axios.get(`${PYTHON_SERVICE}/api/analytics/trends`, {
      params: req.query,
    });
    res.json(response.data);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }
    next(error);
  }
});

module.exports = router;
