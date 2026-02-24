# 🎬 GET STARTED IN 5 MINUTES

## STEP-BY-STEP GUIDE

### Prerequisites Check
- ✅ Node.js installed (v14+)
- ✅ MongoDB installed or running (local/cloud)
- ✅ Text editor or IDE
- ✅ Web browser

---

## 📍 WINDOWS USERS

### Step 1: Navigate to Project
```bash
# Open Command Prompt (cmd.exe)
cd c:\Users\HP\OneDrive\Documents\sandstonecoin
```

### Step 2: Run Setup
```bash
# Run setup script (installs all dependencies)
setup.bat
```

### Step 3: Start MongoDB (New Command Prompt)
```bash
# Make sure MongoDB is installed
mongod

# Or if using MongoDB Atlas (cloud):
# Skip this and update MongoDB URI in .env
```

### Step 4: Start Backend (New Command Prompt)
```bash
cd backend
npm start

# You should see: 🚀 Sandstonecoin Backend running on http://localhost:5000
```

### Step 5: Access Frontend
```bash
# Option A - Direct File
# Open in browser: file:///path/to/sandstonecoin/frontend/index.html

# Option B - Local Server (Recommended)
# In another Command Prompt:
cd frontend
python -m http.server 8000
# Then open: http://localhost:8000
```

---

## 🍎 MAC USERS

### Step 1: Navigate to Project
```bash
# Open Terminal
cd ~/Documents/sandstonecoin
# or wherever you saved it
```

### Step 2: Run Setup
```bash
chmod +x setup.sh
./setup.sh
```

### Step 3: Start MongoDB (New Terminal)
```bash
mongod

# Or use MongoDB Atlas - update .env file
```

### Step 4: Start Backend (New Terminal)
```bash
cd backend
npm start
```

### Step 5: Access Frontend
```bash
# In another Terminal:
cd frontend
python3 -m http.server 8000
# Open: http://localhost:8000
```

---

## 🐧 LINUX USERS

### Step 1-5: Same as Mac
```bash
cd ~/sandstonecoin
chmod +x setup.sh
./setup.sh
# Then follow steps 3-5 from Mac guide
```

---

## 🧪 FIRST TEST - VERIFY EVERYTHING WORKS

### Test 1: Backend is Running
```bash
# Open new terminal/cmd
curl http://localhost:5000/api/health

# Expected response:
# {"status":"Server is running","timestamp":"2026-02-23T..."}
```

### Test 2: Access Home Page
```
Open browser: http://localhost:8000
Expected: Beautiful Sandstonecoin home page
```

### Test 3: Test Registration
1. Click "Get Started" or "Login"
2. Click "Don't have an account? Register here"
3. Fill in:
   - Full Name: Test User
   - Email: test@example.com
   - Password: TestPassword123
   - Phone: (optional)
4. Click "Create Account"
5. You should be redirected to dashboard

### Test 4: Test Investment
1. Go to "Investments" tab
2. Click "Select Plan" on Daily Plan
3. Enter amount: 100
4. Click "Create Investment"
5. See your investment in "My Investments"

### Test 5: Test Loan
1. Go to "Loans" tab
2. Enter:
   - Amount: 1000
   - Duration: 12
   - Interest Rate: 5
3. See monthly payment calculate automatically
4. Click "Submit Application"

---

## 📁 PROJECT FILES YOU NEED

**Essential Files:**
- ✅ `backend/server.js` - Main backend
- ✅ `backend/.env` - Configuration
- ✅ `frontend/index.html` - Home page
- ✅ `frontend/pages/login.html` - Auth page
- ✅ `frontend/pages/dashboard.html` - Dashboard

**Documentation:**
- 📖 `README.md` - Full guide
- 📖 `QUICKSTART.md` - Quick setup
- 📖 `API_DOCS.md` - API reference

---

## ⚙️ CONFIGURATION

### Edit `backend/.env`

```env
# Database Connection
MONGODB_URI=mongodb://localhost:27017/sandstonecoin

# Server Port
PORT=5000

# Security (Change in production!)
JWT_SECRET=sandstonecoin_dev_key

# Environment
NODE_ENV=development
```

### For MongoDB Atlas (Cloud)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sandstonecoin
```

---

## 🔗 IMPORTANT URLS

| What | URL |
|------|-----|
| Home | http://localhost:8000 |
| Login | http://localhost:8000/pages/login.html |
| Dashboard | http://localhost:8000/pages/dashboard.html |
| API Base | http://localhost:5000/api |
| API Health | http://localhost:5000/api/health |

---

## 🐛 TROUBLESHOOTING

### Problem: "Port already in use"
```bash
# Change PORT in backend/.env to 5001
# Or kill process using port 5000:
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### Problem: "MongoDB connection refused"
```bash
# Make sure MongoDB is running
# Windows: mongod
# Mac: brew services start mongodb-community
# Or use MongoDB Atlas (cloud)
```

### Problem: "Cannot GET /"
```bash
# Make sure frontend server is running
# Terminal: cd frontend && python -m http.server 8000
# Check: http://localhost:8000
```

### Problem: "Blank dashboard"
```bash
# Check browser console for errors (F12)
# Verify backend is running: http://localhost:5000/api/health
# Clear browser cache: Ctrl+Shift+Delete
```

---

## 📝 QUICK TEST DATA

### Test User Account
```
Email: demo@sandstonecoin.com
Password: Demo123456
```

### Test Investment
```
Plan: Daily Plan
Amount: $100-$1000
Expected Return: 0.5% daily
```

### Test Loan
```
Amount: $500-$5000
Duration: 6-24 months
Interest Rate: 3-10%
```

---

## 🎯 WHAT TO TRY FIRST

1. ✅ Create an account
2. ✅ View dashboard stats
3. ✅ Browse investment plans
4. ✅ Make a small investment ($100)
5. ✅ Connect a wallet
6. ✅ Apply for a test loan
7. ✅ Claim investment returns
8. ✅ View all transactions

---

## 📊 DASHBOARD WALKTHROUGH

### Overview Tab
- See account balance
- View total invested amount
- Check total returns
- See active investments

### Investments Tab
- View available plans (Daily/Weekly/Monthly)
- Create new investment
- See your investments
- Claim daily returns

### Loans Tab
- View loan calculator
- Apply for loan
- Track your loans
- Make loan payments

### Wallet Tab
- Connect crypto wallet
- Add funds to account
- Withdraw funds
- Support for multiple chains

### Profile Tab
- View your information
- Update profile settings
- Security options
- Logout button

---

## ✨ FEATURES TO EXPLORE

### 🔐 Security
- Secure login system
- Password hashing
- JWT tokens
- Session management

### 💰 Investment Management
- Multiple investment plans
- Daily ROI calculations
- Real-time returns tracking
- Automatic payouts

### 🏦 Loan Services
- Quick applications
- Flexible terms
- Payment calculator
- Status tracking

### 🔗 Wallet Integration
- Multi-chain support
- Secure connections
- Fund management
- Transaction history

### 📊 Dashboard
- Real-time statistics
- Portfolio overview
- Transaction history
- Account management

---

## 🚀 NEXT STEPS

1. **Test all features** in the dashboard
2. **Read documentation** (README.md)
3. **Customize branding** (colors, logo, text)
4. **Configure email** (for notifications)
5. **Setup production** (MongoDB Atlas, etc.)
6. **Deploy** to hosting provider
7. **Monitor** and maintain

---

## 💡 PRO TIPS

- 💾 **Save frequently** when customizing
- 📱 **Test on mobile** - it's responsive!
- 🔄 **Refresh browser** if things look broken
- 🛠️ **Check console** (F12) for error details
- 📚 **Read comments** in code for understanding
- 🔐 **Don't share** JWT_SECRET or credentials
- ⚡ **Use localhost** for testing (no HTTPS needed)

---

## 📞 GETTING HELP

- **Errors?** Check console (F12)
- **API issues?** Check API_DOCS.md
- **Setup problems?** See QUICKSTART.md
- **Deployment?** See DEPLOYMENT.md
- **Code questions?** Read comments

---

## ✅ SUCCESS CHECKLIST

- [ ] Setup complete
- [ ] Backend running
- [ ] Frontend accessible
- [ ] Can register account
- [ ] Can login
- [ ] Can create investment
- [ ] Can apply for loan
- [ ] Can connect wallet
- [ ] Dashboard working
- [ ] All 5+ features tested

---

**You're ready! Start with: `http://localhost:8000`** 🎉

Questions? Check the documentation files or the code comments!
