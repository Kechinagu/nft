# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register
**POST** `/auth/register`

Request:
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "fullName": "John Doe",
  "phone": "+1234567890"
}
```

Response:
```json
{
  "message": "Account created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "507f1f77bcf86cd799439011"
}
```

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

Response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "507f1f77bcf86cd799439011",
  "user": {
    "email": "user@example.com",
    "fullName": "John Doe",
    "balance": 1000.50
  }
}
```

### Get Profile
**GET** `/auth/profile`

Response:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "fullName": "John Doe",
  "phone": "+1234567890",
  "balance": 1000.50,
  "walletAddress": "0x...",
  "kycVerified": false,
  "referralCode": "SANDX1234",
  "totalInvested": 5000.00,
  "totalLoans": 2000.00
}
```

### Update Profile
**PUT** `/auth/profile`

Request:
```json
{
  "fullName": "Jane Doe",
  "phone": "+9876543210"
}
```

Response:
```json
{
  "message": "Profile updated successfully"
}
```

---

## Wallet Endpoints

### Connect Wallet
**POST** `/wallet/connect`

Request:
```json
{
  "walletAddress": "0x742d35Cc6634C0532925a3b844Bc908e4e1b8aFd",
  "chain": "ETH"
}
```

Response:
```json
{
  "message": "Wallet connected successfully",
  "walletId": "507f1f77bcf86cd799439011",
  "walletAddress": "0x742d35Cc6634C0532925a3b844Bc908e4e1b8aFd"
}
```

### Get Wallets
**GET** `/wallet/list`

Response:
```json
{
  "wallets": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "address": "0x742d35Cc6634C0532925a3b844Bc908e4e1b8aFd",
      "chain": "ETH",
      "verified": true,
      "connectedAt": "2026-02-23T10:00:00Z"
    }
  ]
}
```

### Add Funds
**POST** `/wallet/add-funds`

Request:
```json
{
  "amount": 100.00,
  "method": "Credit Card"
}
```

Response:
```json
{
  "message": "Funds added successfully",
  "amount": 100.00,
  "method": "Credit Card"
}
```

### Withdraw Funds
**POST** `/wallet/withdraw`

Request:
```json
{
  "amount": 50.00,
  "walletAddress": "0x742d35Cc6634C0532925a3b844Bc908e4e1b8aFd"
}
```

Response:
```json
{
  "message": "Withdrawal initiated",
  "amount": 50.00,
  "walletAddress": "0x742d35Cc6634C0532925a3b844Bc908e4e1b8aFd"
}
```

---

## Investment Endpoints

### Get Plans
**GET** `/investments/plans`

Response:
```json
{
  "plans": [
    {
      "_id": "daily-plan",
      "name": "Daily Plan",
      "description": "Earn daily returns on your investment",
      "minInvestment": 100,
      "dailyReturn": 0.5,
      "duration": 30,
      "totalReturn": 15,
      "riskLevel": "low"
    }
  ]
}
```

### Create Investment
**POST** `/investments/create`

Request:
```json
{
  "planId": "daily-plan",
  "amount": 500.00
}
```

Response:
```json
{
  "message": "Investment created successfully",
  "investmentId": "507f1f77bcf86cd799439011",
  "plan": "Daily Plan",
  "amount": 500.00
}
```

### Get My Investments
**GET** `/investments/my-investments`

Response:
```json
{
  "investments": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "planName": "Daily Plan",
      "amount": 500.00,
      "dailyReturn": 2.50,
      "status": "active",
      "startDate": "2026-02-23T10:00:00Z",
      "endDate": "2026-03-25T10:00:00Z",
      "totalReturns": 7.50,
      "claimedReturns": 5.00,
      "nextClaimDate": "2026-02-24T10:00:00Z",
      "daysCompleted": 1
    }
  ]
}
```

### Claim Returns
**POST** `/investments/claim-returns`

Request:
```json
{
  "investmentId": "507f1f77bcf86cd799439011"
}
```

Response:
```json
{
  "message": "Returns claimed successfully",
  "amount": 2.50,
  "newBalance": 2502.50
}
```

---

## Loan Endpoints

### Apply for Loan
**POST** `/loans/apply`

Request:
```json
{
  "amount": 2000.00,
  "interestRate": 5.0,
  "duration": 12,
  "currency": "USD"
}
```

Response:
```json
{
  "message": "Loan application submitted",
  "loanId": "507f1f77bcf86cd799439011",
  "amount": 2000.00,
  "status": "pending"
}
```

### Get My Loans
**GET** `/loans/my-loans`

Response:
```json
{
  "loans": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "amount": 2000.00,
      "currency": "USD",
      "interestRate": 5.0,
      "duration": 12,
      "status": "active",
      "monthlyPayment": 175.42,
      "paidAmount": 350.83,
      "remainingAmount": 1649.17,
      "createdAt": "2026-02-23T10:00:00Z",
      "dueDate": "2027-02-23T10:00:00Z"
    }
  ]
}
```

### Pay Loan
**POST** `/loans/pay`

Request:
```json
{
  "loanId": "507f1f77bcf86cd799439011",
  "amount": 175.42
}
```

Response:
```json
{
  "message": "Loan payment processed",
  "amount": 175.42,
  "remainingAmount": 1473.75,
  "status": "active"
}
```

---

## Dashboard Endpoints

### Get User Dashboard
**GET** `/dashboard/user`

Response:
```json
{
  "user": {
    "name": "John Doe",
    "email": "john@example.com",
    "joinDate": "2026-02-23T10:00:00Z"
  },
  "balance": 2500.50,
  "totalInvested": 5000.00,
  "totalReturns": 450.00,
  "activeInvestments": 3,
  "totalLoans": 2000.00,
  "loansPaid": 350.83,
  "walletAddress": "0x742d35Cc6634C0532925a3b844Bc908e4e1b8aFd",
  "kycVerified": false,
  "referralCode": "SANDX1234"
}
```

### Get Platform Stats
**GET** `/dashboard/stats`

Response:
```json
{
  "totalUsers": 1250,
  "totalInvestments": 5340,
  "totalInvestedAmount": 2500000.00,
  "platformStatus": "Active",
  "lastUpdated": "2026-02-23T15:30:00Z"
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message here",
  "message": "Additional details (if available)"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## Rate Limits

- Authentication: 5 requests/minute
- General endpoints: 30 requests/minute
- Investment endpoints: 10 requests/minute
- Loan endpoints: 10 requests/minute

---

## Testing

Use curl or Postman to test endpoints:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password","fullName":"Test User"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# Get Profile (with token)
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
