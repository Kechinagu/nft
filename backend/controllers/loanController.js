const Loan = require('../models/Loan');
const User = require('../models/User');

exports.applyForLoan = async (req, res) => {
  try {
    const { amount, interestRate, duration, currency } = req.body;

    if (!amount || !interestRate || !duration) {
      return res.status(400).json({ error: 'Amount, interest rate, and duration are required' });
    }

    const db = req.app.locals.db;
    const loanId = await Loan.create(db, {
      userId: req.userId,
      amount,
      interestRate,
      duration,
      currency
    });

    res.json({
      message: 'Loan application submitted',
      loanId: loanId.toString(),
      amount,
      status: 'pending'
    });
  } catch (err) {
    console.error('Apply for loan error:', err);
    res.status(500).json({ error: 'Failed to apply for loan' });
  }
};

exports.getLoans = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const loans = await Loan.findByUserId(db, req.userId);

    res.json({ loans });
  } catch (err) {
    console.error('Get loans error:', err);
    res.status(500).json({ error: 'Failed to fetch loans' });
  }
};

exports.payLoan = async (req, res) => {
  try {
    const { loanId, amount } = req.body;

    if (!loanId || !amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid loan ID and amount are required' });
    }

    const db = req.app.locals.db;
    const loan = await Loan.findById(db, loanId);

    if (!loan) {
      return res.status(404).json({ error: 'Loan not found' });
    }

    if (loan.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const user = await User.findById(db, req.userId);

    if (user.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    await Loan.makeLoanPayment(db, loanId, amount);
    await User.updateBalance(db, req.userId, -amount);

    const updatedLoan = await Loan.findById(db, loanId);

    res.json({
      message: 'Loan payment processed',
      amount,
      remainingAmount: updatedLoan.remainingAmount,
      status: updatedLoan.remainingAmount <= 0 ? 'completed' : 'active'
    });
  } catch (err) {
    console.error('Pay loan error:', err);
    res.status(500).json({ error: 'Failed to process loan payment' });
  }
};
