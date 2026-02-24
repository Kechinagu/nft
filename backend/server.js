const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoClient } = require('mongodb');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../frontend')));

// MongoDB Connection
let db;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sandstonecoin';

MongoClient.connect(mongoUri, { useUnifiedTopology: true })
  .then(client => {
    console.log('✓ Connected to MongoDB');
    db = client.db('sandstonecoin');
    app.locals.db = db;
    initializeDatabase(db);
  })
  .catch(err => console.error('MongoDB Connection Error:', err));

// Initialize database with collections
async function initializeDatabase(db) {
  try {
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);

    if (!collectionNames.includes('users')) {
      await db.createCollection('users');
      console.log('✓ Created users collection');
    }
    if (!collectionNames.includes('investments')) {
      await db.createCollection('investments');
      console.log('✓ Created investments collection');
    }
    if (!collectionNames.includes('loans')) {
      await db.createCollection('loans');
      console.log('✓ Created loans collection');
    }
    if (!collectionNames.includes('wallets')) {
      await db.createCollection('wallets');
      console.log('✓ Created wallets collection');
    }
    if (!collectionNames.includes('investmentPlans')) {
      await populateInvestmentPlans(db);
    }
  } catch (err) {
    console.error('Database initialization error:', err);
  }
}

async function populateInvestmentPlans(db) {
  const plans = [
    {
      _id: 'daily-plan',
      name: 'Daily Plan',
      description: 'Earn daily returns on your investment',
      minInvestment: 100,
      dailyReturn: 0.5,
      duration: 30,
      totalReturn: 15,
      riskLevel: 'low'
    },
    {
      _id: 'weekly-plan',
      name: 'Weekly Plan',
      description: 'Higher weekly returns for committed investors',
      minInvestment: 500,
      dailyReturn: 1.2,
      duration: 60,
      totalReturn: 42,
      riskLevel: 'medium'
    },
    {
      _id: 'monthly-plan',
      name: 'Monthly Plan',
      description: 'Maximum returns for long-term investors',
      minInvestment: 1000,
      dailyReturn: 2.0,
      duration: 90,
      totalReturn: 180,
      riskLevel: 'medium-high'
    }
  ];

  await db.collection('investmentPlans').insertMany(plans);
  console.log('✓ Created investment plans');
}

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/wallet', require('./routes/wallet'));
app.use('/api/loans', require('./routes/loans'));
app.use('/api/investments', require('./routes/investments'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.get('/:page', (req, res) => {
  const page = req.params.page;
  res.sendFile(path.join(__dirname, `../frontend/pages/${page}.html`), (err) => {
    if (err) res.redirect('/');
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Sandstonecoin Backend running on http://localhost:${PORT}`);
});
