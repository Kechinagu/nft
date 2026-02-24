const User = require('../models/User');
const Investment = require('../models/Investment');
const Loan = require('../models/Loan');

exports.getDashboard = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const user = await User.findById(db, req.userId);
    const investments = await Investment.findByUserId(db, req.userId);
    const loans = await Loan.findByUserId(db, req.userId);

    const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
    const totalReturns = investments.reduce((sum, inv) => sum + inv.totalReturns, 0);
    const activeInvestments = investments.filter(inv => inv.status === 'active').length;
    const totalLoanAmount = loans.reduce((sum, loan) => sum + loan.amount, 0);
    const loansPaid = loans.reduce((sum, loan) => sum + loan.paidAmount, 0);

    res.json({
      user: {
        name: user.fullName,
        email: user.email,
        joinDate: user.createdAt
      },
      balance: user.balance,
      totalInvested,
      totalReturns,
      activeInvestments,
      totalLoans: totalLoanAmount,
      loansPaid,
      walletAddress: user.walletAddress,
      kycVerified: user.kycVerified,
      referralCode: user.referralCode
    });
  } catch (err) {
    console.error('Get dashboard error:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const db = req.app.locals.db;
    
    const totalUsers = await db.collection('users').countDocuments();
    const totalInvestments = await db.collection('investments').countDocuments();
    const totalInvestedAmount = await db.collection('investments').aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]).toArray();

    res.json({
      totalUsers,
      totalInvestments,
      totalInvestedAmount: totalInvestedAmount[0]?.total || 0,
      platformStatus: 'Active',
      lastUpdated: new Date()
    });
  } catch (err) {
    console.error('Get stats error:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};
