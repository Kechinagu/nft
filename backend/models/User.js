const bcrypt = require('bcryptjs');
const { ObjectId } = require('mongodb');

class User {
  static async create(db, userData) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    
    const user = {
      email: userData.email,
      password: hashedPassword,
      fullName: userData.fullName,
      phone: userData.phone || '',
      walletAddress: null,
      balance: 0,
      totalInvested: 0,
      totalLoans: 0,
      kycVerified: false,
      referralCode: Math.random().toString(36).substring(2, 10).toUpperCase(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('users').insertOne(user);
    return result.insertedId;
  }

  static async findByEmail(db, email) {
    return await db.collection('users').findOne({ email: email.toLowerCase() });
  }

  static async findById(db, userId) {
    try {
      return await db.collection('users').findOne({ _id: new ObjectId(userId) });
    } catch (err) {
      return null;
    }
  }

  static async updateBalance(db, userId, amount) {
    return await db.collection('users').updateOne(
      { _id: new ObjectId(userId) },
      { $inc: { balance: amount }, $set: { updatedAt: new Date() } }
    );
  }

  static async updateWalletAddress(db, userId, walletAddress) {
    return await db.collection('users').updateOne(
      { _id: new ObjectId(userId) },
      { $set: { walletAddress, updatedAt: new Date() } }
    );
  }

  static async verifyPassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

module.exports = User;
