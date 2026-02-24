const express = require('express');
const router = express.Router();
const investmentController = require('../controllers/investmentController');
const authenticateToken = require('../middleware/auth');

router.get('/plans', investmentController.getPlans);
router.post('/create', authenticateToken, investmentController.createInvestment);
router.get('/my-investments', authenticateToken, investmentController.getInvestments);
router.post('/claim-returns', authenticateToken, investmentController.claimReturns);

module.exports = router;
