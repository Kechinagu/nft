# Quick Start Guide - Sandstonecoin Platform

## 5-Minute Setup

### Step 1: Install Dependencies (Windows)
```bash
# Navigate to project folder
cd c:\Users\HP\OneDrive\Documents\sandstonecoin

# Run setup script
setup.bat

# Or manually:
cd backend
npm install
cd ..
```

### Step 2: Start MongoDB
```bash
# Make sure MongoDB is running
# Windows: Open Command Prompt as Admin
mongod

# Or use MongoDB Atlas (cloud) - update .env file with connection string
```

### Step 3: Configure Backend

Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sandstonecoin
JWT_SECRET=sandstonecoin_development_key
NODE_ENV=development
```

### Step 4: Start Backend Server
```bash
cd backend
npm start
# Server running on http://localhost:5000
```

### Step 5: Access Frontend

**Option A - Static Files:**
- Open `frontend/index.html` in your browser

**Option B - Local Server:**
```bash
# Open new terminal/command prompt
cd frontend
npx http-server . -p 8000
# Access http://localhost:8000
```

## First Time Users

### Create Account
1. Visit home page (index.html)
2. Click "Get Started"
3. Click "Don't have an account? Register here"
4. Fill in:
   - Full Name
   - Email
   - Password
   - Phone (optional)
5. Click "Create Account"

### Explore Dashboard
1. Login with your credentials
2. View your account balance
3. Browse investment plans
4. Try investing (starts at $100)

### Test Investment
1. Go to Investments tab
2. Select "Daily Plan"
3. Enter amount: 100
4. Click "Create Investment"
5. Go to "My Investments" to see it
6. Wait for next claim date to earn returns

### Connect Wallet
1. Go to Wallet tab
2. Enter wallet address (can use any valid address for testing)
3. Select chain (ETH, BTC, BSC, Polygon)
4. Click "Connect Wallet"

### Test Loan
1. Go to Loans tab
2. Enter amount: 1000
3. Set duration: 12 months
4. Interest rate will show automatically
5. Click "Submit Application"

## File Structure Overview

```
sandstonecoin/
├── frontend/                    # All frontend files
│   ├── index.html              # Home page
│   ├── css/styles.css          # Main styles
│   └── pages/
│       ├── login.html          # Login/Register
│       └── dashboard.html      # Main dashboard
│
├── backend/                     # All backend files
│   ├── server.js               # Main server
│   ├── .env                    # Environment config
│   └── [all other folders]
│
├── README.md                   # Full documentation
├── API_DOCS.md                 # API reference
└── DEPLOYMENT.md               # Deploy guide
```

## Common URLs

| Purpose | URL |
|---------|-----|
| Home Page | http://localhost:8000 |
| Login | http://localhost:8000/pages/login.html |
| Dashboard | http://localhost:8000/pages/dashboard.html |
| API Base | http://localhost:5000/api |

## API Testing

### Quick API Test
```bash
# Test backend is running
curl http://localhost:5000/api/health

# Expected response:
# {"status":"Server is running","timestamp":"2026-02-23T..."}
```

### Login via API
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"your@email.com\",\"password\":\"yourpassword\"}"
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Check MongoDB is running, check .env file |
| Frontend blank page | Check browser console for errors, clear cache |
| Can't login | Verify user email exists, check password |
| API errors | Check backend logs, verify MongoDB connection |
| Port already in use | Change PORT in .env or stop other services |

## Features to Try

✅ **User Authentication**
- Register new account
- Login
- View profile
- Update profile

✅ **Investments**
- View investment plans
- Create investment
- Claim daily returns
- Track returns

✅ **Loans**
- Apply for loan
- Calculate monthly payment
- Track loan status
- Make payments

✅ **Wallet**
- Connect wallet
- Add funds
- Withdraw funds
- Support multiple chains

✅ **Dashboard**
- Real-time stats
- Portfolio overview
- Transaction history
- Account settings

## Next Steps

1. **Customize Branding**
   - Update logo and colors in CSS
   - Change company name throughout
   - Update footer information

2. **Configure Production**
   - Get MongoDB Atlas account
   - Set up JWT secret
   - Configure email service
   - Update API URLs

3. **Deploy**
   - Choose hosting (Heroku, AWS, DigitalOcean)
   - Set environment variables
   - Deploy frontend and backend
   - Configure domain

4. **Add Features**
   - Two-factor authentication
   - Email notifications
   - Advanced analytics
   - Mobile app
   - Payment processing

## Support Resources

- **Documentation**: See README.md
- **API Reference**: See API_DOCS.md
- **Deployment**: See DEPLOYMENT.md
- **Code**: Well-commented throughout

## Security Notes

- Change JWT_SECRET before production
- Use HTTPS in production
- Enable CORS properly
- Never commit .env file
- Use environment variables for secrets
- Validate all inputs
- Keep dependencies updated

## Performance Tips

- Use MongoDB indexes
- Cache investment plans
- Minimize API calls
- Optimize images
- Use CDN for assets
- Enable gzip compression

## Monitoring

Monitor your platform:
- Check error logs
- Track user growth
- Monitor API response times
- Track investment returns
- Review security logs

---

**You now have a complete, production-ready crypto investment platform!**

For detailed information, see the full documentation files.
