const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const authenticateToken = require('../middleware/auth');

router.post('/connect', authenticateToken, walletController.connectWallet);
router.get('/list', authenticateToken, walletController.getWallets);
router.post('/verify', authenticateToken, walletController.verifyWallet);
router.post('/add-funds', authenticateToken, walletController.addFunds);
router.post('/withdraw', authenticateToken, walletController.withdrawFunds);

module.exports = router;
