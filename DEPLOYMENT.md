# Deployment Guide

Complete guide for deploying the Product CRUD API to production.

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Configuration](#environment-configuration)
3. [Docker Deployment](#docker-deployment)
4. [Cloud Deployment Options](#cloud-deployment-options)
5. [Database Setup](#database-setup)
6. [Security Hardening](#security-hardening)
7. [Monitoring & Maintenance](#monitoring--maintenance)

## Pre-Deployment Checklist

Before deploying to production:

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Strong JWT secret generated
- [ ] Database backup strategy in place
- [ ] SSL/TLS certificates ready
- [ ] Domain name configured
- [ ] CORS origins updated
- [ ] Error logging configured
- [ ] Monitoring tools set up
- [ ] Documentation updated

## Environment Configuration

### Backend Environment Variables

Create `.env` file in backend:

```env
# Server
PORT=5000
NODE_ENV=production

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/productdb?retryWrites=true&w=majority

# JWT
JWT_SECRET=your-super-strong-secret-key-min-32-characters-long
JWT_EXPIRE=7d

# CORS (Update with your frontend URL)
CORS_ORIGIN=https://your-frontend-domain.com
```

### Frontend Environment Variables

Create `.env.production` file in frontend:

```env
REACT_APP_API_URL=https://your-api-domain.com/api
```

### Generate Strong JWT Secret

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Using OpenSSL
openssl rand -hex 64
```

## Docker Deployment

### Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    restart: always
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=${MONGODB_URI}
      - JWT_SECRET=${JWT_SECRET}
      - JWT_EXPIRE=7d
    networks:
      - app-network

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    restart: always
    ports:
      - "80:80"
      - "443:443"
    depends_on:
      - backend
    networks:
      - app-network
    volumes:
      - ./ssl:/etc/nginx/ssl

networks:
  app-network:
    driver: bridge
```

### Deploy with Docker

```bash
# Build and start
docker-compose -f docker-compose.prod.yml up -d --build

# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Stop services
docker-compose -f docker-compose.prod.yml down
```

## Cloud Deployment Options

### Option 1: Heroku

#### Backend Deployment

```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create your-app-name-backend

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your-mongodb-uri
heroku config:set JWT_SECRET=your-jwt-secret
heroku config:set JWT_EXPIRE=7d

# Deploy
git subtree push --prefix backend heroku main

# Or use Heroku Git
cd backend
git init
heroku git:remote -a your-app-name-backend
git add .
git commit -m "Deploy backend"
git push heroku main
```

#### Frontend Deployment (Vercel/Netlify)

**Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod

# Set environment variable in Vercel dashboard
# REACT_APP_API_URL=https://your-backend.herokuapp.com/api
```

**Netlify:**
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
cd frontend
npm run build
netlify deploy --prod --dir=build

# Set environment variable in Netlify dashboard
```

### Option 2: AWS

#### Backend on AWS Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize
cd backend
eb init

# Create environment
eb create production-env

# Set environment variables
eb setenv NODE_ENV=production MONGODB_URI=your-uri JWT_SECRET=your-secret

# Deploy
eb deploy

# Open app
eb open
```

#### Frontend on AWS S3 + CloudFront

```bash
# Build frontend
cd frontend
npm run build

# Upload to S3
aws s3 sync build/ s3://your-bucket-name

# Configure CloudFront distribution
# Point to S3 bucket
# Enable HTTPS
```

### Option 3: DigitalOcean

#### Using App Platform

1. Connect GitHub repository
2. Configure build settings:
   - Backend: Node.js, build command: `npm run build`, run command: `npm start`
   - Frontend: Static site, build command: `npm run build`, output directory: `build`
3. Set environment variables
4. Deploy

#### Using Droplet (VPS)

```bash
# SSH into droplet
ssh root@your-droplet-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Clone repository
git clone your-repo-url
cd product-crud-api

# Create .env files
nano backend/.env
nano frontend/.env

# Deploy
docker-compose -f docker-compose.prod.yml up -d

# Setup Nginx reverse proxy (optional)
apt install nginx
nano /etc/nginx/sites-available/default
```

Nginx configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Database Setup

### MongoDB Atlas (Recommended)

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free tier

2. **Create Cluster**
   - Choose cloud provider (AWS/GCP/Azure)
   - Select region closest to your users
   - Choose M0 (free tier) or paid tier

3. **Configure Security**
   - Database Access: Create user with password
   - Network Access: Add IP addresses (0.0.0.0/0 for all, or specific IPs)

4. **Get Connection String**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Replace `<dbname>` with your database name

5. **Update Environment Variable**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/productdb?retryWrites=true&w=majority
   ```

### Self-Hosted MongoDB

```bash
# Install MongoDB
# Ubuntu
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Secure MongoDB
mongo
use admin
db.createUser({
  user: "admin",
  pwd: "strongpassword",
  roles: ["root"]
})

# Update connection string
MONGODB_URI=mongodb://admin:strongpassword@localhost:27017/productdb?authSource=admin
```

## Security Hardening

### 1. Update CORS Configuration

In `backend/src/server.ts`:

```typescript
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'https://your-frontend-domain.com',
  credentials: true
}));
```

### 2. Add Rate Limiting

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api', limiter);
```

### 3. Enable HTTPS

#### Using Let's Encrypt (Free SSL)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Auto-renewal
sudo certbot renew --dry-run
```

### 4. Environment Variables Security

- Never commit `.env` files
- Use secrets management (AWS Secrets Manager, HashiCorp Vault)
- Rotate secrets regularly
- Use different secrets for each environment

### 5. Database Security

- Enable authentication
- Use strong passwords
- Limit network access
- Enable encryption at rest
- Regular backups
- Monitor access logs

## Monitoring & Maintenance

### Logging

#### Winston Logger Setup

```bash
cd backend
npm install winston
```

Create `backend/src/utils/logger.ts`:

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

export default logger;
```

### Error Tracking

#### Sentry Integration

```bash
npm install @sentry/node
```

In `backend/src/server.ts`:

```typescript
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.errorHandler());
```

### Uptime Monitoring

Use services like:
- UptimeRobot (free)
- Pingdom
- StatusCake
- New Relic

### Performance Monitoring

- Application Performance Monitoring (APM)
- Database query optimization
- Response time tracking
- Memory usage monitoring

### Backup Strategy

#### Automated MongoDB Backups

```bash
# Create backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="$MONGODB_URI" --out="/backups/backup_$DATE"

# Compress
tar -czf "/backups/backup_$DATE.tar.gz" "/backups/backup_$DATE"
rm -rf "/backups/backup_$DATE"

# Keep only last 7 days
find /backups -name "backup_*.tar.gz" -mtime +7 -delete
```

Add to crontab:
```bash
# Daily backup at 2 AM
0 2 * * * /path/to/backup-script.sh
```

### Health Checks

Add health check endpoint in `backend/src/server.ts`:

```typescript
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

## Post-Deployment

### 1. Verify Deployment

```bash
# Check backend
curl https://your-api-domain.com/health

# Check frontend
curl https://your-frontend-domain.com

# Test API
curl https://your-api-domain.com/api/products
```

### 2. Monitor Logs

```bash
# Docker
docker-compose logs -f

# Heroku
heroku logs --tail

# AWS
eb logs
```

### 3. Performance Testing

```bash
# Load test
ab -n 1000 -c 10 https://your-api-domain.com/api/products
```

### 4. Set Up Alerts

Configure alerts for:
- Server downtime
- High error rates
- Slow response times
- Database issues
- High memory/CPU usage

## Rollback Strategy

### Docker

```bash
# List images
docker images

# Rollback to previous image
docker-compose down
docker tag your-image:latest your-image:backup
docker tag your-image:previous your-image:latest
docker-compose up -d
```

### Heroku

```bash
# View releases
heroku releases

# Rollback
heroku rollback v123
```

### Git-based

```bash
# Revert to previous commit
git revert HEAD
git push origin main
```

## Troubleshooting

### Common Issues

**Application won't start**
- Check environment variables
- Verify database connection
- Check logs for errors

**Database connection failed**
- Verify connection string
- Check network access
- Ensure database is running

**CORS errors**
- Update CORS_ORIGIN
- Check frontend API URL
- Verify headers

**High memory usage**
- Check for memory leaks
- Optimize database queries
- Increase server resources

## Maintenance Checklist

### Daily
- [ ] Check error logs
- [ ] Monitor uptime
- [ ] Review performance metrics

### Weekly
- [ ] Review security alerts
- [ ] Check backup status
- [ ] Update dependencies (if needed)

### Monthly
- [ ] Security audit
- [ ] Performance optimization
- [ ] Database maintenance
- [ ] Review and rotate secrets

## Conclusion

Your application is now deployed! 🎉

Key points:
- ✅ Environment configured
- ✅ Database secured
- ✅ HTTPS enabled
- ✅ Monitoring active
- ✅ Backups automated
- ✅ Logs centralized

For support, refer to:
- [README.md](README.md)
- [DOCUMENTATION.md](DOCUMENTATION.md)
- [TESTING_GUIDE.md](TESTING_GUIDE.md)
