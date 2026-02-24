const { ObjectId } = require('mongodb');

class Wallet {
  static async connect(db, userId, walletData) {
    const wallet = {
      userId: new ObjectId(userId),
      address: walletData.address,
      chain: walletData.chain || 'ETH',
      connectedAt: new Date(),
      verified: false
    };

    const existingWallet = await db.collection('wallets').findOne({ 
      userId: new ObjectId(userId),
      chain: wallet.chain 
    });

    if (existingWallet) {
      await db.collection('wallets').updateOne(
        { _id: existingWallet._id },
        { $set: { address: wallet.address, connectedAt: new Date() } }
      );
      return existingWallet._id;
    }

    const result = await db.collection('wallets').insertOne(wallet);
    return result.insertedId;
  }

  static async getByUserId(db, userId) {
    return await db.collection('wallets')
      .find({ userId: new ObjectId(userId) })
      .toArray();
  }

  static async verifyWallet(db, walletId) {
    return await db.collection('wallets').updateOne(
      { _id: new ObjectId(walletId) },
      { $set: { verified: true } }
    );
  }
}

module.exports = Wallet;
