const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    const { email, password, fullName, phone } = req.body;

    if (!email || !password || !fullName) {
      return res.status(400).json({ error: 'Email, password, and full name are required' });
    }

    const db = req.app.locals.db;
    const existingUser = await User.findByEmail(db, email);

    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const userId = await User.create(db, { email: email.toLowerCase(), password, fullName, phone });

    const token = jwt.sign(
      { userId: userId.toString(), email: email.toLowerCase() },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      message: 'Account created successfully',
      token,
      userId: userId.toString()
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed', message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const db = req.app.locals.db;
    const user = await User.findByEmail(db, email.toLowerCase());

    if (!user || !(await User.verifyPassword(password, user.password))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { userId: user._id.toString(), email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      message: 'Login successful',
      token,
      userId: user._id.toString(),
      user: {
        email: user.email,
        fullName: user.fullName,
        balance: user.balance
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed', message: err.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const user = await User.findById(db, req.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      userId: user._id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      balance: user.balance,
      walletAddress: user.walletAddress,
      kycVerified: user.kycVerified,
      referralCode: user.referralCode,
      totalInvested: user.totalInvested,
      totalLoans: user.totalLoans
    });
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, phone } = req.body;
    const db = req.app.locals.db;

    await db.collection('users').updateOne(
      { _id: require('mongodb').ObjectId(req.userId) },
      { $set: { fullName, phone, updatedAt: new Date() } }
    );

    res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};
