const express = require('express');
const router = express.Router();
const { getApiInfo } = require('../controllers/api.controller');

// Endpoint: GET /api
router.get('/', getApiInfo);

module.exports = router;
