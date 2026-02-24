const Investment = require('../models/Investment');
const User = require('../models/User');

exports.getPlans = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const plans = await Investment.getPlans(db);

    res.json({ plans });
  } catch (err) {
    console.error('Get plans error:', err);
    res.status(500).json({ error: 'Failed to fetch plans' });
  }
};

exports.createInvestment = async (req, res) => {
  try {
    const { planId, amount } = req.body;

    if (!planId || !amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid plan and amount are required' });
    }

    const db = req.app.locals.db;
    const user = await User.findById(db, req.userId);

    if (user.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    const plan = await Investment.getPlanById(db, planId);

    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }

    if (amount < plan.minInvestment) {
      return res.status(400).json({ 
        error: `Minimum investment is ${plan.minInvestment}` 
      });
    }

    const investmentId = await Investment.create(db, {
      userId: req.userId,
      planId,
      planName: plan.name,
      amount,
      dailyReturn: (amount * plan.dailyReturn) / 100,
      duration: plan.duration
    });

    await User.updateBalance(db, req.userId, -amount);

    res.json({
      message: 'Investment created successfully',
      investmentId: investmentId.toString(),
      plan: plan.name,
      amount
    });
  } catch (err) {
    console.error('Create investment error:', err);
    res.status(500).json({ error: 'Failed to create investment' });
  }
};

exports.getInvestments = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const investments = await Investment.findByUserId(db, req.userId);

    const investmentsWithData = investments.map(inv => ({
      _id: inv._id,
      planName: inv.planName,
      amount: inv.amount,
      dailyReturn: inv.dailyReturn,
      status: inv.status,
      startDate: inv.startDate,
      endDate: inv.endDate,
      totalReturns: inv.totalReturns,
      claimedReturns: inv.claimedReturns,
      nextClaimDate: inv.nextClaimDate,
      daysCompleted: Math.floor((new Date() - inv.startDate) / (1000 * 60 * 60 * 24))
    }));

    res.json({ investments: investmentsWithData });
  } catch (err) {
    console.error('Get investments error:', err);
    res.status(500).json({ error: 'Failed to fetch investments' });
  }
};

exports.claimReturns = async (req, res) => {
  try {
    const { investmentId } = req.body;

    if (!investmentId) {
      return res.status(400).json({ error: 'Investment ID is required' });
    }

    const db = req.app.locals.db;
    const investment = await Investment.findById(db, investmentId);

    if (!investment) {
      return res.status(404).json({ error: 'Investment not found' });
    }

    if (investment.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const now = new Date();
    if (now < investment.nextClaimDate) {
      return res.status(400).json({ error: 'Cannot claim returns yet' });
    }

    const dailyReturns = investment.dailyReturn;
    await Investment.updateReturns(db, investmentId, dailyReturns);
    await User.updateBalance(db, req.userId, dailyReturns);

    res.json({
      message: 'Returns claimed successfully',
      amount: dailyReturns,
      newBalance: (await User.findById(db, req.userId)).balance
    });
  } catch (err) {
    console.error('Claim returns error:', err);
    res.status(500).json({ error: 'Failed to claim returns' });
  }
};
