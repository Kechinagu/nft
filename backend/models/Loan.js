const { ObjectId } = require('mongodb');

class Loan {
  static async create(db, loanData) {
    const monthlyPayment = (loanData.amount * (1 + loanData.interestRate / 100)) / loanData.duration;
    
    const loan = {
      userId: new ObjectId(loanData.userId),
      amount: loanData.amount,
      currency: loanData.currency || 'USD',
      interestRate: loanData.interestRate,
      duration: loanData.duration,
      status: 'active',
      monthlyPayment: monthlyPayment,
      paidAmount: 0,
      remainingAmount: loanData.amount,
      createdAt: new Date(),
      dueDate: new Date(Date.now() + loanData.duration * 30 * 24 * 60 * 60 * 1000)
    };

    const result = await db.collection('loans').insertOne(loan);
    return result.insertedId;
  }

  static async findByUserId(db, userId) {
    return await db.collection('loans')
      .find({ userId: new ObjectId(userId) })
      .toArray();
  }

  static async findById(db, loanId) {
    return await db.collection('loans').findOne({ _id: new ObjectId(loanId) });
  }

  static async updateLoanStatus(db, loanId, status) {
    return await db.collection('loans').updateOne(
      { _id: new ObjectId(loanId) },
      { $set: { status, updatedAt: new Date() } }
    );
  }

  static async makeLoanPayment(db, loanId, amount) {
    return await db.collection('loans').updateOne(
      { _id: new ObjectId(loanId) },
      { 
        $inc: { paidAmount: amount, remainingAmount: -amount },
        $set: { updatedAt: new Date() }
      }
    );
  }
}

module.exports = Loan;
