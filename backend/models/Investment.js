const { ObjectId } = require('mongodb');

class Investment {
  static async create(db, investmentData) {
    const investment = {
      userId: new ObjectId(investmentData.userId),
      planId: investmentData.planId,
      planName: investmentData.planName,
      amount: investmentData.amount,
      dailyReturn: investmentData.dailyReturn,
      status: 'active',
      startDate: new Date(),
      endDate: new Date(Date.now() + investmentData.duration * 24 * 60 * 60 * 1000),
      totalReturns: 0,
      daysCompleted: 0,
      claimedReturns: 0,
      nextClaimDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
      createdAt: new Date()
    };

    const result = await db.collection('investments').insertOne(investment);
    return result.insertedId;
  }

  static async findByUserId(db, userId) {
    return await db.collection('investments')
      .find({ userId: new ObjectId(userId) })
      .toArray();
  }

  static async findById(db, investmentId) {
    return await db.collection('investments').findOne({ _id: new ObjectId(investmentId) });
  }

  static async updateReturns(db, investmentId, returns) {
    return await db.collection('investments').updateOne(
      { _id: new ObjectId(investmentId) },
      { 
        $inc: { totalReturns: returns, claimedReturns: returns },
        $set: { updatedAt: new Date() }
      }
    );
  }

  static async getPlans(db) {
    return await db.collection('investmentPlans').find({}).toArray();
  }

  static async getPlanById(db, planId) {
    return await db.collection('investmentPlans').findOne({ _id: planId });
  }
}

module.exports = Investment;
