const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
const authenticateToken = require('../middleware/auth');

router.post('/apply', authenticateToken, loanController.applyForLoan);
router.get('/my-loans', authenticateToken, loanController.getLoans);
router.post('/pay', authenticateToken, loanController.payLoan);

module.exports = router;
