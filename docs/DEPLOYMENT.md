# 🚀 Deployment Guide - MedLearn Platform

Complete step-by-step guide for deploying MedLearn on various platforms.

## Table of Contents
1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [AWS EC2 Deployment](#aws-ec2-deployment)
4. [AWS ECS Deployment](#aws-ecs-deployment)
5. [Render.com Deployment](#rendercom-deployment)
6. [Vercel & Railway Deployment](#vercel--railway-deployment)
7. [Production Best Practices](#production-best-practices)

---

## Local Development

### Quick Start

```bash
# Clone repository
git clone <repo-url>
cd medical

# Backend setup
cd backend
npm install
cp .env.example .env
npm run dev

# Frontend setup (new terminal)
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000`

### Database Setup

```bash
# Start MongoDB locally
brew services start mongodb-community  # macOS
# or
sudo systemctl start mongodb           # Linux

# Seed sample data
cd backend
npm run seed
```

---

## Docker Deployment

### Prerequisites
- Docker Desktop installed
- 4GB+ RAM available

### Steps

```bash
# Navigate to docker directory
cd docker

# Build and start all services
docker-compose up --build

# Create sample data (optional)
docker exec medical-backend npm run seed

# Access services
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# MongoDB: localhost:27017
```

### Useful Commands

```bash
# View logs
docker-compose logs -f backend

# Stop services
docker-compose down

# Rebuild images
docker-compose up --build

# Run migrations
docker exec medical-backend npm run migrate
```

---

## AWS EC2 Deployment

### Prerequisites
- AWS Account
- EC2 Instance (t3.medium or larger)
- Ubuntu 20.04 LTS
- Domain name (optional)

### Step 1: Launch EC2 Instance

```bash
# SSH into instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
sudo apt-get install -y mongodb

# Install Nginx
sudo apt-get install -y nginx
```

### Step 2: Clone & Setup Backend

```bash
# Clone repository
git clone <repo-url> /app
cd /app/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with production values

# Seed database
npm run seed

# Install PM2 for process management
sudo npm install -g pm2

# Start backend
pm2 start src/server.js --name "medical-backend"
pm2 startup
pm2 save
```

### Step 3: Build & Deploy Frontend

```bash
cd /app/frontend

npm install
npm run build

# Copy build to web root
sudo cp -r dist/* /var/www/html/

# Set permissions
sudo chown -R www-data:www-data /var/www/html/
```

### Step 4: Configure Nginx

```bash
# Edit nginx config
sudo nano /etc/nginx/sites-available/default
```

Paste this configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    # Frontend
    root /var/www/html;
    index index.html;

    # React router fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # WebSocket support
    location /socket.io {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_buffering off;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
        proxy_set_header Host $host;
    }
}
```

```bash
# Test nginx config
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx
```

### Step 5: SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt-get install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Auto-renewal (already configured)
sudo systemctl enable certbot.timer
```

### Monitoring

```bash
# View backend logs
pm2 logs medical-backend

# Monitor system
pm2 monit

# Check status
pm2 status
```

---

## AWS ECS Deployment

### Create ECR Repositories

```bash
# Login to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

# Create repositories
aws ecr create-repository --repository-name medical-backend --region us-east-1
aws ecr create-repository --repository-name medical-frontend --region us-east-1
aws ecr create-repository --repository-name medical-redis --region us-east-1
```

### Build & Push Images

```bash
# Backend
docker build -f docker/Dockerfile.backend -t medical-backend:latest .
docker tag medical-backend:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/medical-backend:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/medical-backend:latest

# Frontend
docker build -f docker/Dockerfile.frontend -t medical-frontend:latest .
docker tag medical-frontend:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/medical-frontend:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/medical-frontend:latest
```

### Create ECS Cluster

```bash
# Via AWS Console or CLI
aws ecs create-cluster --cluster-name medical-platform

# Create task definitions, services, and load balancers via AWS Console
```

---

## Render.com Deployment

### Deploy Backend

1. Push code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click "New+" → "Web Service"
4. Connect GitHub repository
5. Configure:
   - **Name**: medical-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add Environment Variables:
   - `MONGODB_URI`: (MongoDB Atlas connection string)
   - `JWT_SECRET`: (generate strong secret)
   - `NODE_ENV`: `production`
   - Other API keys
7. Click Deploy

### Deploy Frontend

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New+" → "Static Site"
3. Connect frontend repository
4. Configure:
   - **Name**: medical-frontend
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
5. Set Environment:
   - `VITE_API_URL`: (your backend Render URL)
6. Click Deploy

### Setup MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Add to Render environment variables

---

## Vercel & Railway Deployment

### Vercel (Frontend Only)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel

# Configure environment variables in Vercel dashboard
```

### Railway (Full Stack)

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Deploy backend
cd backend
railway up

# Deploy frontend
cd frontend
railway up
```

---

## Production Best Practices

### 1. Environment Variables

```bash
# Never commit secrets to git
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore

# Use environment-specific configs
NODE_ENV=production
LOG_LEVEL=info
```

### 2. Database

```bash
# Enable MongoDB authentication
use admin
db.createUser({ user: "admin", pwd: "password", roles: ["root"] })

# Enable SSL/TLS
# Configure connection string with credentials
mongodb+srv://user:pass@cluster.mongodb.net/dbname?ssl=true

# Regular backups
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/dbname"
```

### 3. Security

```bash
# API Security
- Enable rate limiting (already in place)
- Use HTTPS only (via Nginx or load balancer)
- CORS configured to specific domains
- Helmet middleware for security headers
- Input validation on all endpoints

# Database Security
- Enable authentication
- Use firewall rules
- Encrypt at rest
- Enable audit logging

# Environment
- Rotate secrets regularly
- Use AWS Secrets Manager
- Implement API key rotation
- Monitor suspicious activity
```

### 4. Performance

```bash
# Redis Caching
- Cache frequently accessed data
- Session storage
- Rate limit tracking

# CDN (CloudFront for S3)
- Static asset caching
- Image optimization
- Geographic distribution

# Database Indexing
- Index frequently queried fields
- Monitor query performance
```

### 5. Monitoring & Logging

```bash
# Application Monitoring
- PM2 Plus for process monitoring
- New Relic or DataDog for APM
- Error tracking with Sentry

# Logging
- Winston for structured logging
- Centralized logging (CloudWatch, ELK)
- Log retention policies

# Alerts
- Email alerts for errors
- Uptime monitoring
- Performance alerts
```

### 6. CI/CD Pipeline

```yaml
# GitHub Actions (.github/workflows/deploy.yml)
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm test
      - run: npm run build
      - name: Deploy to AWS
        run: # deployment script
```

### 7. Scaling

- **Horizontal Scaling**: Load balancer with multiple instances
- **Vertical Scaling**: Upgrade instance type
- **Database Scaling**: Read replicas, sharding
- **Caching**: Redis for hot data
- **CDN**: CloudFront for static assets

---

## Troubleshooting

### Backend Won't Start
```bash
# Check logs
pm2 logs medical-backend

# Verify environment variables
echo $MONGODB_URI

# Test database connection
mongodb connection-string
```

### Frontend Not Connecting to Backend
```bash
# Check CORS configuration in backend
# Verify API_URL in frontend .env
# Check network tab in browser dev tools
```

### High Memory Usage
```bash
# Monitor memory
pm2 monit

# Check for memory leaks
# Restart services
pm2 restart all
```

### Database Issues
```bash
# Check connection
mongo "mongodb+srv://..."

# View indexes
db.collection.getIndexes()

# Monitor performance
db.currentOp()
```

---

**Deployment Complete!** Your MedLearn platform is now live.

For additional support, check the main README.md or contact support@medlearn.com
