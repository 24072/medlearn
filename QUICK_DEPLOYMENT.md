# 🚀 MedLearn Quick Deployment Guide

**Deployment Time: ~30 minutes**

## What You'll Need

1. **GitHub Account** (free)
2. **Render.com Account** (free tier available)
3. **MongoDB Atlas** (free tier available)
4. **API Keys** (from services below)

---

## Part 1: Prepare Your Code (5 minutes)

### 1.1 Initialize Git Repository

```powershell
# Navigate to project
cd d:\AI\medical

# Initialize git
git init
git add .
git commit -m "MedLearn Platform - Initial Release v1.0"

# Create GitHub repo at https://github.com/new
# Then add remote and push:
git remote add origin https://github.com/YOUR_USERNAME/medlearn.git
git branch -M main
git push -u origin main
```

### 1.2 Verify Files Structure

Make sure you have these key files:
```
✓ backend/package.json (with start:prod script)
✓ backend/Procfile (for Render)
✓ backend/.env.example (template)
✓ frontend/package.json
✓ frontend/vite.config.js
✓ render.yaml (configuration)
```

---

## Part 2: Setup MongoDB Atlas (3 minutes)

### 2.1 Create Cluster

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Click "Create" → Choose "Free" tier
4. Select region: `US-EAST-1` (default)
5. Click "Create Cluster"

### 2.2 Create Database User

1. In Atlas, go to "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `medlearn_user`
5. Password: `Generate secure password` (save this!)
6. Database Privileges: "Read and write to any database"
7. Add User

### 2.3 Get Connection String

1. Go to "Database" → "Connect"
2. Choose "Connect your application"
3. Copy connection string: `mongodb+srv://medlearn_user:password@cluster.mongodb.net/medlearn?retryWrites=true&w=majority`
4. Replace `password` with your actual password
5. **Save this connection string!**

### 2.4 Configure IP Access

1. Go to "Network Access"
2. Click "Add IP Address"
3. Choose "Allow access from anywhere" (for development)
4. For production, add specific IPs
5. Confirm

---

## Part 3: Collect API Keys (5 minutes)

Get these credentials and **save them somewhere safe**:

- [ ] **Stripe**: https://stripe.com → Dashboard → API Keys
  - Copy: `pk_test_...` (Public) and `sk_test_...` (Secret)

- [ ] **Razorpay**: https://razorpay.com → Settings → API Keys
  - Copy: Key ID and Key Secret

- [ ] **OpenAI**: https://platform.openai.com → API Keys
  - Copy: API key `sk-...`

- [ ] **SendGrid**: https://app.sendgrid.com → API Keys
  - Copy: Full access API key

- [ ] **Google OAuth**: https://console.cloud.google.com
  - Create OAuth 2.0 credentials
  - Copy: Client ID and Client Secret

- [ ] **Twilio**: https://www.twilio.com → Console
  - Copy: Account SID, Auth Token, Phone Number

- [ ] **Firebase**: https://console.firebase.google.com
  - Create project
  - Download JSON credentials

---

## Part 4: Deploy Backend to Render (10 minutes)

### 4.1 Create Render Service

1. Go to https://render.com (sign up free)
2. Click "New +" → "Web Service"
3. Connect GitHub account
4. Select `medlearn` repository
5. Configure:
   - **Name**: `medlearn-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run start:prod`
   - **Plan**: Free (or Starter for better performance)

### 4.2 Add Environment Variables

Click "Advanced" and add these environment variables:

```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://medlearn-frontend.onrender.com

MONGODB_URI=mongodb+srv://medlearn_user:PASSWORD@cluster.mongodb.net/medlearn?retryWrites=true&w=majority

JWT_SECRET=generate_a_long_random_string_here_at_least_32_characters

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

STRIPE_PUBLIC_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

OPENAI_API_KEY=sk-your_openai_api_key

SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=noreply@medlearn.com

TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY=your_firebase_private_key
FIREBASE_CLIENT_EMAIL=your_firebase_client_email

AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_S3_BUCKET=your_bucket_name
```

### 4.3 Deploy!

1. Click "Create Web Service"
2. **Wait 5-10 minutes** for deployment
3. You'll see a success message
4. **Copy your backend URL**: `https://medlearn-backend.onrender.com`

### 4.4 Test Backend

```powershell
# Test if backend is running
curl https://medlearn-backend.onrender.com/api/health
```

Expected response: `{ "status": "ok" }`

---

## Part 5: Deploy Frontend to Render (10 minutes)

### 5.1 Create Static Site

1. In Render Dashboard, click "New +" → "Static Site"
2. Connect same GitHub repository
3. Configure:
   - **Name**: `medlearn-frontend`
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`

### 5.2 Add Environment Variables

```env
VITE_API_URL=https://medlearn-backend.onrender.com
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### 5.3 Deploy!

1. Click "Create Static Site"
2. **Wait 10-15 minutes** for build and deployment
3. **Copy your frontend URL**: `https://medlearn-frontend.onrender.com`

---

## Part 6: Post-Deployment Verification (5 minutes)

### 6.1 Test Frontend

1. Open: https://medlearn-frontend.onrender.com
2. You should see MedLearn landing page
3. Try signing up
4. Check if it connects to backend

### 6.2 Test API Endpoints

```powershell
# Test health check
curl https://medlearn-backend.onrender.com/api/health

# Test courses endpoint
curl https://medlearn-backend.onrender.com/api/courses

# Test login
curl -X POST https://medlearn-backend.onrender.com/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{"email":"test@example.com","password":"password123"}'
```

### 6.3 Verify Database Connection

1. Check Render logs: Dashboard → Service → Logs
2. Look for: `Connected to MongoDB`
3. No "connection" errors should appear

---

## Part 7: Update External Services (5 minutes)

### Update Google OAuth

1. Go to https://console.cloud.google.com
2. OAuth 2.0 → Authorized redirect URIs
3. Add: `https://medlearn-backend.onrender.com/api/auth/google/callback`
4. Save

### Update Stripe Webhooks

1. Go to https://dashboard.stripe.com → Webhooks
2. Add endpoint: `https://medlearn-backend.onrender.com/api/payments/webhook`
3. Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`
4. Save and copy signing secret to Render env vars

### Update Razorpay Webhooks

1. Go to Razorpay Dashboard → Webhooks
2. Add webhook: `https://medlearn-backend.onrender.com/api/payments/razorpay-webhook`
3. Select events: `order.paid`, `order.failed`
4. Save

---

## 🎉 You're Live!

Your MedLearn platform is now deployed!

**Frontend**: https://medlearn-frontend.onrender.com
**Backend**: https://medlearn-backend.onrender.com

### Next Steps

1. **Test thoroughly**: Try all features
2. **Monitor**: Check Render logs for errors
3. **Collect feedback**: Get users to test
4. **Optimize**: Improve based on data
5. **Add domain**: Connect custom domain (optional)
6. **Setup backups**: Enable MongoDB Atlas backups
7. **Scale**: Upgrade to paid plans as needed

---

## 🆘 Troubleshooting

### Backend won't start
- Check logs in Render dashboard
- Verify all environment variables are set
- Ensure MongoDB connection string is correct
- Check `npm start:prod` command works locally

### Frontend shows "API not found"
- Verify `VITE_API_URL` environment variable
- Check backend service is running
- Clear browser cache
- Rebuild frontend: `npm run build`

### Can't connect to database
- Check MongoDB Atlas IP whitelist
- Verify connection string in .env
- Test connection: `mongo "mongodb+srv://..."`
- Check database user permissions

### Payments not working
- Verify Stripe/Razorpay keys in Render
- Check webhook endpoints are configured
- Test with sandbox keys first
- Review payment service logs

### Custom domain not working
- Allow 24-48 hours for DNS propagation
- Verify CNAME/A records point to Render
- Check SSL certificate status

---

## 📞 Need Help?

- **Render Docs**: https://render.com/docs
- **MongoDB Docs**: https://docs.mongodb.com/
- **Stripe Docs**: https://stripe.com/docs
- **Project Repo**: Your GitHub repository

---

**Deployment Completed!** 🚀

Save your backend and frontend URLs for reference.
