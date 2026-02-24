# Sandstonecoin Platform - Deployment & Configuration Guide

## Environment Configuration

### Development Setup
```bash
# Backend
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sandstonecoin
JWT_SECRET=dev-secret-key-change-in-production
NODE_ENV=development
```

### Production Setup
```bash
# Backend
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/sandstonecoin
JWT_SECRET=long-random-secure-key-minimum-32-characters
NODE_ENV=production
WALLET_API_KEY=your_wallet_provider_api_key
EMAIL_SERVICE=gmail
EMAIL_USER=noreply@sandstonecoin.com
EMAIL_PASS=app_specific_password
```

## Database Setup

### MongoDB Collections

#### Users Collection
```javascript
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ createdAt: -1 })
```

#### Investments Collection
```javascript
db.investments.createIndex({ userId: 1 })
db.investments.createIndex({ status: 1 })
db.investments.createIndex({ startDate: -1 })
```

#### Loans Collection
```javascript
db.loans.createIndex({ userId: 1 })
db.loans.createIndex({ status: 1 })
db.loans.createIndex({ dueDate: 1 })
```

#### Wallets Collection
```javascript
db.wallets.createIndex({ userId: 1 })
db.wallets.createIndex({ address: 1 }, { unique: true })
```

## Backend Dependencies

Install all dependencies:
```bash
cd backend
npm install
```

### Core Dependencies
- express: Web framework
- mongodb: Database driver
- jsonwebtoken: JWT authentication
- bcryptjs: Password hashing
- dotenv: Environment variables
- cors: CORS support
- axios: HTTP client
- nodemailer: Email service

## Frontend Assets

### CSS Optimization
- Global styles: `css/styles.css` (main stylesheet)
- Dashboard styles: `css/dashboard.css` (dashboard-specific)
- Minify for production: Use CSS minifier

### JavaScript Optimization
- API client: `js/api.js` (reusable API functions)
- Authentication: `js/auth.js` (auth logic)
- Dashboard: `js/dashboard.js` (dashboard functionality)
- Minify for production: Use JavaScript minifier

## Security Configuration

### CORS Settings
```javascript
app.use(cors({
  origin: ['https://sandstonecoin.com', 'https://www.sandstonecoin.com'],
  credentials: true
}));
```

### HTTPS/SSL
- Use certificates from Let's Encrypt
- Force HTTPS redirect in production
- Set secure cookie flags

### Rate Limiting
```bash
npm install express-rate-limit
```

### Input Validation
- Use express-validator
- Validate all inputs server-side
- Sanitize user data

## API Rate Limits

- Authentication endpoints: 5 requests/minute
- General endpoints: 30 requests/minute
- Investment endpoints: 10 requests/minute
- Loan endpoints: 10 requests/minute

## Caching Strategy

### Client-side
- Cache static assets (1 year)
- Cache API responses (5 minutes)
- Use localStorage for user data

### Server-side
- Cache investment plans (24 hours)
- Cache user profile (1 hour)
- Use Redis for session storage

## Monitoring & Logging

### Log Levels
- ERROR: System errors and failures
- WARN: Warning conditions
- INFO: General information
- DEBUG: Debug information (dev only)

### Monitoring Tools
- PM2: Process monitoring
- Winston: Logging library
- New Relic: Performance monitoring
- Datadog: Infrastructure monitoring

## Backup & Recovery

### Database Backup
- Daily automated backups
- 30-day retention
- Backup to S3 or cloud storage
- Test restore procedures monthly

### Code Backup
- Git repository
- GitHub/GitLab as backup
- Tagged releases for production

## Performance Optimization

### Frontend
- Lazy load images
- Code splitting
- Minify assets
- Enable gzip compression
- Use CDN for assets

### Backend
- Database indexing
- Query optimization
- Connection pooling
- Caching layer
- Load balancing

## Scaling Strategy

### Horizontal Scaling
- Multiple backend instances
- Load balancer (Nginx/HAProxy)
- Redis for session storage
- MongoDB replica sets

### Vertical Scaling
- Increase server resources
- Upgrade database tier
- Optimize slow queries

## Testing Checklist

- [ ] Unit tests for models
- [ ] Integration tests for APIs
- [ ] End-to-end tests
- [ ] Load testing
- [ ] Security testing
- [ ] Cross-browser testing
- [ ] Mobile responsiveness
- [ ] API documentation

## Release Checklist

- [ ] All tests passing
- [ ] Code review complete
- [ ] Documentation updated
- [ ] Environment variables set
- [ ] Database migrations run
- [ ] Cache cleared
- [ ] CDN invalidated
- [ ] Monitoring configured
- [ ] Alerts configured
- [ ] Backup verified

## Post-Launch Monitoring

- Monitor uptime (99.9%)
- Track error rates
- Monitor response times
- Track user metrics
- Monitor database performance
- Review logs daily
- Update documentation
