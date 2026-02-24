const Wallet = require('../models/Wallet');
const User = require('../models/User');

exports.connectWallet = async (req, res) => {
  try {
    const { walletAddress, chain } = req.body;

    if (!walletAddress || !chain) {
      return res.status(400).json({ error: 'Wallet address and chain are required' });
    }

    const db = req.app.locals.db;
    const walletId = await Wallet.connect(db, req.userId, { address: walletAddress, chain });

    await User.updateWalletAddress(db, req.userId, walletAddress);

    res.json({
      message: 'Wallet connected successfully',
      walletId: walletId.toString(),
      walletAddress
    });
  } catch (err) {
    console.error('Connect wallet error:', err);
    res.status(500).json({ error: 'Failed to connect wallet' });
  }
};

exports.getWallets = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const wallets = await Wallet.getByUserId(db, req.userId);

    res.json({ wallets });
  } catch (err) {
    console.error('Get wallets error:', err);
    res.status(500).json({ error: 'Failed to fetch wallets' });
  }
};

exports.verifyWallet = async (req, res) => {
  try {
    const { walletId } = req.body;
    const db = req.app.locals.db;

    await Wallet.verifyWallet(db, walletId);

    res.json({ message: 'Wallet verified successfully' });
  } catch (err) {
    console.error('Verify wallet error:', err);
    res.status(500).json({ error: 'Failed to verify wallet' });
  }
};

exports.addFunds = async (req, res) => {
  try {
    const { amount, method } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount is required' });
    }

    const db = req.app.locals.db;
    await User.updateBalance(db, req.userId, amount);

    res.json({
      message: 'Funds added successfully',
      amount,
      method
    });
  } catch (err) {
    console.error('Add funds error:', err);
    res.status(500).json({ error: 'Failed to add funds' });
  }
};

exports.withdrawFunds = async (req, res) => {
  try {
    const { amount, walletAddress } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount is required' });
    }

    const db = req.app.locals.db;
    const user = await User.findById(db, req.userId);

    if (user.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    await User.updateBalance(db, req.userId, -amount);

    res.json({
      message: 'Withdrawal initiated',
      amount,
      walletAddress
    });
  } catch (err) {
    console.error('Withdraw funds error:', err);
    res.status(500).json({ error: 'Failed to withdraw funds' });
  }
};
