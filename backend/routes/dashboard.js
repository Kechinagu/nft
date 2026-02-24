const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const authenticateToken = require('../middleware/auth');

router.get('/user', authenticateToken, dashboardController.getDashboard);
router.get('/stats', dashboardController.getStats);

module.exports = router;
