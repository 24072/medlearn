# MedLearn - Render.com Deployment Guide

This guide will help you deploy MedLearn to Render.com for production use.

## Prerequisites

1. **GitHub Account** - Your code must be pushed to GitHub
2. **Render Account** - Sign up at https://render.com
3. **MongoDB Atlas** - Cloud database at https://www.mongodb.com/cloud/atlas
4. **API Keys Ready**:
   - Stripe keys (pk_test, sk_test)
   - Razorpay keys
   - OpenAI API key
   - SendGrid API key
   - Twilio credentials
   - Firebase credentials
   - Google OAuth credentials

## Step 1: Prepare GitHub Repository

```bash
# Initialize git if not already done
cd d:\AI\medical
git init
git add .
git commit -m "Initial commit - MedLearn platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/medlearn.git
git push -u origin main
```

## Step 2: Setup MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user
4. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/medlearn?retryWrites=true&w=majority`
5. Note this for later

## Step 3: Deploy Backend to Render

### Create New Web Service

1. Go to https://render.com/dashboard
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: medlearn-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm run start:prod`
   - **Plan**: Free (or paid for better performance)

### Set Environment Variables

In Render dashboard, add these to your service:

```
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://medlearn-frontend.onrender.com

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medlearn?retryWrites=true&w=majority

# JWT
JWT_SECRET=use_a_strong_random_string_here_min_32_chars

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Stripe
STRIPE_PUBLIC_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# OpenAI
OPENAI_API_KEY=sk-your_openai_key

# SendGrid
SENDGRID_API_KEY=your_sendgrid_key
SENDGRID_FROM_EMAIL=noreply@medlearn.com

# Twilio
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_number

# Firebase
FIREBASE_PROJECT_ID=your_firebase_project
FIREBASE_PRIVATE_KEY=your_firebase_key
FIREBASE_CLIENT_EMAIL=your_firebase_email

# AWS S3 (or use Cloudinary)
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_S3_BUCKET=your_bucket_name

# Redis (Render provides this)
REDIS_URL=redis://your_redis_url
```

### Deploy Backend

Once you add environment variables:
1. Click "Deploy"
2. Wait for deployment to complete (5-10 minutes)
3. Note your backend URL: `https://medlearn-backend.onrender.com`

## Step 4: Deploy Frontend to Render

### Create New Static Site

1. In Render dashboard, click "New +" → "Static Site"
2. Connect your GitHub repository
3. Configure:
   - **Name**: medlearn-frontend
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`

### Set Environment Variables

In the Static Site settings:

```
VITE_API_URL=https://medlearn-backend.onrender.com
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key
```

### Deploy Frontend

1. Click "Deploy"
2. Wait for build to complete (10-15 minutes)
3. Your site is live at: `https://medlearn-frontend.onrender.com`

## Step 5: Post-Deployment Setup

### Verify Deployment

```bash
# Check backend health
curl https://medlearn-backend.onrender.com/api/health

# Check frontend loads
Open https://medlearn-frontend.onrender.com in browser
```

### Update API Keys

1. Update Google OAuth redirect URI to: `https://medlearn-backend.onrender.com/api/auth/google/callback`
2. Update Stripe webhook URL to: `https://medlearn-backend.onrender.com/api/payments/webhook`
3. Update Razorpay webhook URL to: `https://medlearn-backend.onrender.com/api/payments/razorpay-webhook`

### Seed Database

```bash
# Connect to Render's backend service shell
# Run seed script
curl -X POST https://medlearn-backend.onrender.com/api/seed
```

## Step 6: Custom Domain (Optional)

1. In Render dashboard, go to your service
2. Click "Custom Domain"
3. Add your domain (e.g., medlearn.com)
4. Follow DNS configuration steps

## Troubleshooting

### Backend won't start
- Check environment variables are set correctly
- Check MongoDB connection string
- Check Node version in package.json
- View logs in Render dashboard

### Frontend build fails
- Ensure VITE_ prefix for environment variables
- Check package.json build script
- Check all imports are correct

### API calls fail
- Verify VITE_API_URL matches backend URL
- Check CORS is enabled in backend
- Check network tab in browser DevTools

### Database issues
- Verify MongoDB connection string
- Check database user permissions
- Check IP whitelist in MongoDB Atlas (allow all IPs for now)

## Monitoring

1. **Logs**: View in Render dashboard
2. **Metrics**: Check CPU, memory, disk usage
3. **Alerts**: Set up email notifications for failures

## Scaling

As you grow:

1. Upgrade Render plan from Free to Starter/Pro
2. Add Redis for caching
3. Add CDN for static files
4. Setup database replication in MongoDB Atlas

## Next Steps

1. Test all features thoroughly
2. Get SSL certificate (Render provides free)
3. Setup automated backups for MongoDB
4. Configure email/SMS notifications
5. Monitor performance and user feedback
6. Iterate and improve based on data

---

For more help, visit:
- Render Docs: https://render.com/docs
- MongoDB Atlas: https://docs.mongodb.com/atlas/
- Troubleshooting: Check docs/DEPLOYMENT.md for more details
