# Sandstonecoin - Crypto Investment Platform

A complete, production-ready crypto investment platform with wallet connector, loan services, daily investment plans, user authentication, and comprehensive dashboard.

## Features

### 🔐 User Authentication
- Secure registration and login
- JWT token-based authentication
- Password hashing with bcryptjs
- User profile management

### 💰 Investment Management
- Multiple investment plans (Daily, Weekly, Monthly)
- Daily ROI calculations
- Real-time return claims
- Investment tracking and history

### 🏦 Loan Services
- Quick loan applications
- Adjustable loan terms and interest rates
- Monthly payment calculator
- Loan payment processing
- Loan status tracking

### 🔗 Wallet Integration
- Multi-chain wallet support (ETH, BTC, BSC, Polygon)
- Secure wallet connection and verification
- Fund management (Add/Withdraw)
- Wallet balance tracking

### 📊 Dashboard
- Real-time statistics
- Investment portfolio overview
- Loan management interface
- Wallet integration panel
- User profile settings

### 🏢 Company Access
- Institutional-grade features
- Bulk operations support
- Advanced analytics
- User management

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **bcryptjs** - Password encryption
- **CORS** - Cross-origin support

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with modern gradients and animations
- **Vanilla JavaScript** - No dependencies required
- **Responsive Design** - Mobile-first approach

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Create .env file
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sandstonecoin
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

4. Start the server:
```bash
npm start
# For development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

The frontend is already configured to work with the backend. Simply ensure:

1. Backend is running on `http://localhost:5000`
2. Open `index.html` in your browser or serve with:
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx http-server ./frontend -p 8000
```

Access the frontend at `http://localhost:8000`

## Project Structure

```
sandstonecoin/
├── backend/
│   ├── config/              # Configuration files
│   ├── controllers/         # Business logic
│   │   ├── authController.js
│   │   ├── walletController.js
│   │   ├── investmentController.js
│   │   ├── loanController.js
│   │   └── dashboardController.js
│   ├── middleware/          # Authentication middleware
│   ├── models/              # Database models
│   │   ├── User.js
│   │   ├── Investment.js
│   │   ├── Loan.js
│   │   └── Wallet.js
│   ├── routes/              # API endpoints
│   │   ├── auth.js
│   │   ├── wallet.js
│   │   ├── investments.js
│   │   ├── loans.js
│   │   └── dashboard.js
│   ├── server.js            # Main server file
│   ├── .env                 # Environment variables
│   └── package.json
│
├── frontend/
│   ├── css/
│   │   ├── styles.css       # Global styles
│   │   └── dashboard.css    # Dashboard styles
│   ├── js/
│   │   ├── api.js           # API client
│   │   ├── auth.js          # Authentication logic
│   │   └── dashboard.js     # Dashboard logic
│   ├── pages/
│   │   ├── login.html       # Login/Register page
│   │   └── dashboard.html   # Main dashboard
│   └── index.html           # Home page
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Wallet
- `POST /api/wallet/connect` - Connect wallet
- `GET /api/wallet/list` - Get connected wallets
- `POST /api/wallet/add-funds` - Add funds to account
- `POST /api/wallet/withdraw` - Withdraw funds

### Investments
- `GET /api/investments/plans` - Get all investment plans
- `POST /api/investments/create` - Create new investment
- `GET /api/investments/my-investments` - Get user investments
- `POST /api/investments/claim-returns` - Claim daily returns

### Loans
- `POST /api/loans/apply` - Apply for loan
- `GET /api/loans/my-loans` - Get user loans
- `POST /api/loans/pay` - Make loan payment

### Dashboard
- `GET /api/dashboard/user` - Get dashboard data
- `GET /api/dashboard/stats` - Get platform statistics

## Usage Guide

### User Registration & Login
1. Click "Get Started" on the home page
2. Register with email, password, and full name
3. Login with credentials
4. Access dashboard

### Creating Investment
1. Go to Investments tab
2. Select investment plan (Daily, Weekly, Monthly)
3. Enter investment amount
4. Confirm investment
5. Monitor returns in real-time

### Applying for Loan
1. Go to Loans tab
2. Enter loan amount and duration
3. View monthly payment calculation
4. Submit application
5. Track loan status

### Connecting Wallet
1. Go to Wallet tab
2. Enter wallet address
3. Select blockchain chain
4. Connect wallet
5. Add funds from connected wallet

## Security Features

- **Password Encryption**: bcryptjs hashing
- **JWT Authentication**: Secure token-based auth
- **CORS Protection**: Cross-origin request handling
- **Input Validation**: Server-side validation
- **Secure Headers**: Security middleware
- **Database Indexing**: Optimized queries

## Performance Optimization

- Minimized CSS and JavaScript
- Efficient database queries
- Responsive image handling
- Lazy loading for investments
- Caching strategies

## Deployment Guide

### Heroku Deployment

1. Create Heroku account and install CLI
2. Login: `heroku login`
3. Create app: `heroku create sandstonecoin-app`
4. Set environment variables:
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
```
5. Deploy: `git push heroku main`

### AWS Deployment

1. Use EC2 for backend
2. Use S3 for static frontend files
3. Use RDS for MongoDB (or MongoDB Atlas)
4. Use CloudFront for CDN
5. Configure Route 53 for DNS

### Docker Deployment

1. Create Dockerfile for backend
2. Create docker-compose.yml
3. Build and push to Docker Hub
4. Deploy to your hosting provider

## Monitoring & Maintenance

- Monitor error logs regularly
- Check database performance
- Update dependencies monthly
- Backup database daily
- Monitor API response times
- Track user activity

## Support & Documentation

For issues or questions:
- Email: support@sandstonecoin.com
- Documentation: See API_DOCS.md
- FAQ: See FAQ.md

## License

© 2026 Sandstonecoin. All rights reserved.

## Disclaimer

This platform is for educational and demonstration purposes. Cryptocurrency investments carry risk. Always conduct proper due diligence before investing. Not financial advice.

## Troubleshooting

### Backend won't start
- Check MongoDB connection
- Verify PORT is not in use
- Check .env file configuration

### Frontend won't connect
- Ensure backend is running
- Check CORS configuration
- Clear browser cache

### Database errors
- Verify MongoDB is running
- Check connection string
- Review error logs

## Contributing

Pull requests welcome. Please follow code standards and add tests for new features.

## Version

Current Version: 1.0.0
Release Date: February 2026
