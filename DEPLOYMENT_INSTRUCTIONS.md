# 🚀 MEDLEARN DEPLOYMENT - NEXT STEPS

**Status**: ✅ Git repository initialized with 78 files

---

## STEP 1: Push to GitHub (5 minutes)

### Option A: Using GitHub CLI (Easiest)
```powershell
# Install GitHub CLI if needed
# choco install gh

# Login to GitHub
gh auth login

# Create repository
gh repo create medlearn --public --source=. --remote=origin --push
```

### Option B: Using GitHub Web Interface
1. Go to https://github.com/new
2. Repository name: `medlearn`
3. Description: "Complete Medical Learning Platform"
4. Click "Create repository"
5. In PowerShell:
```powershell
cd d:\AI\medical
git remote add origin https://github.com/YOUR_USERNAME/medlearn.git
git branch -M main
git push -u origin main
```

### Option C: Using Git Desktop
1. Download GitHub Desktop: https://desktop.github.com
2. File → Clone Repository → Create New
3. Local path: `d:\AI\medical`
4. Click "Create Repository"
5. Publish to GitHub

---

## STEP 2: Setup MongoDB Atlas (5 minutes)

### 1. Create Account & Cluster
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free account)
3. Create Organization & Project
4. Click "Build a Database"
5. Choose **FREE** tier
6. Select region closest to you (e.g., us-east-1)
7. Cluster Name: `medlearn-prod`
8. Click "Create Deployment"

### 2. Create Database User
1. In MongoDB Atlas Dashboard
2. Database Access → Add New Database User
3. Username: `medlearn`
4. Auto-generate Password (copy it!)
5. Role: "Atlast Admin"
6. Add User

### 3. Add IP Address
1. Network Access → Add IP Address
2. Click "Add Current IP Address" (for now)
3. OR Add `0.0.0.0/0` (allows all IPs)
4. Click "Confirm"

### 4. Get Connection String
1. Click "Databases" → Click "Connect"
2. Choose "Drivers"
3. Select "Node.js" and "4.0 or later"
4. Copy connection string
5. Replace `<password>` with your password
6. Replace `myFirstDatabase` with `medlearn`

**Example:**
```
mongodb+srv://medlearn:YOUR_PASSWORD@medlearn-prod.xxxxx.mongodb.net/medlearn?retryWrites=true&w=majority
```

### 5. Update Backend .env
```powershell
# Open backend/.env
notepad d:\AI\medical\backend\.env

# Find: MONGODB_URI=mongodb://localhost:27017/medical-platform
# Replace with: MONGODB_URI=mongodb+srv://medlearn:PASSWORD@cluster-name.mongodb.net/medlearn?retryWrites=true&w=majority
```

---

## STEP 3: Gather API Keys (10 minutes)

### A. Stripe (Payment Processing)
1. Go to https://stripe.com (sign up free)
2. Dashboard → API keys
3. Reveal **Publishable Key** (pk_test_...)
4. Reveal **Secret Key** (sk_test_...)
5. Add to `backend/.env`:
```env
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

### B. OpenAI (AI Chatbot)
1. Go to https://platform.openai.com
2. Sign up or login
3. Billing → Set up paid account (add credit card)
4. API keys → Create new secret key
5. Copy key and add to `backend/.env`:
```env
OPENAI_API_KEY=sk-...
```

### C. SendGrid (Email Notifications)
1. Go to https://sendgrid.com (sign up free)
2. Settings → API Keys
3. Create API Key (full access)
4. Copy and add to `backend/.env`:
```env
SENDGRID_API_KEY=SG....
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
```

### D. Twilio (SMS Notifications)
1. Go to https://www.twilio.com (sign up free, $15 credit)
2. Console Dashboard → Account info
3. Copy Account SID, Auth Token
4. Buy phone number (Explore Products → Phone Numbers)
5. Add to `backend/.env`:
```env
TWILIO_ACCOUNT_SID=ACxxxxxx
TWILIO_AUTH_TOKEN=xxxxxx
TWILIO_PHONE_NUMBER=+1234567890
```

### E. Firebase (Push Notifications)
1. Go to https://firebase.google.com (free)
2. Create Project
3. Project Settings → Service Accounts
4. Generate Private Key (JSON)
5. Copy values to `backend/.env`:
```env
FIREBASE_PROJECT_ID=your-project
FIREBASE_PRIVATE_KEY=your-key
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@...
```

### F. Google OAuth (Social Login)
1. Go to https://console.cloud.google.com
2. Create new project: `medlearn`
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web app)
5. Add redirect URIs (both localhost and Render URLs later):
   - `http://localhost:3000`
   - `http://localhost:5000`
6. Copy Client ID & Secret:
```env
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxx
```

### G. Razorpay (Payment Alternative)
1. Go to https://razorpay.com (sign up free, India only)
2. Settings → API Keys
3. Copy Key ID (rzp_test_...)
4. Copy Key Secret
5. Add to `backend/.env`:
```env
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
```

---

## STEP 4: Deploy Backend to Render (10 minutes)

### 1. Create Web Service
1. Go to https://render.com (free account)
2. Click "New +" → Web Service
3. Select "Public Git repository"
4. Paste GitHub URL: `https://github.com/YOUR_USERNAME/medlearn.git`
5. Click "Continue"

### 2. Configure Service
- **Name**: `medlearn-backend`
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm run start:prod`
- **Branch**: `main`

### 3. Add Environment Variables
Click "Advanced" then "Add Environment Variable" for each:

```
MONGO_URI=mongodb+srv://medlearn:PASSWORD@...
NODE_ENV=production
PORT=5000
JWT_SECRET=medlearn-jwt-secret-change-in-production
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLIC_KEY=pk_test_...
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...
OPENAI_API_KEY=sk-...
SENDGRID_API_KEY=SG...
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...
FIREBASE_PROJECT_ID=...
FIREBASE_PRIVATE_KEY=...
FIREBASE_CLIENT_EMAIL=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
FRONTEND_URL=https://medlearn-frontend.onrender.com
BACKEND_URL=https://medlearn-backend.onrender.com
```

### 4. Deploy
1. Click "Create Web Service"
2. Wait for deployment (~2-3 minutes)
3. Copy your backend URL: `https://medlearn-backend.onrender.com`

---

## STEP 5: Deploy Frontend to Render (10 minutes)

### 1. Create Static Site
1. Back on Render dashboard
2. Click "New +" → Static Site
3. Select `medlearn` repository
4. Click "Continue"

### 2. Configure Build
- **Name**: `medlearn-frontend`
- **Build Command**: `cd frontend && npm install && npm run build`
- **Publish Directory**: `frontend/dist`
- **Branch**: `main`

### 3. Add Frontend Environment Variables
Click "Advanced" → "Add Environment Variable":

```
VITE_API_URL=https://medlearn-backend.onrender.com
VITE_GOOGLE_CLIENT_ID=...
VITE_STRIPE_PUBLIC_KEY=pk_test_...
VITE_RAZORPAY_KEY_ID=...
```

### 4. Deploy
1. Click "Create Static Site"
2. Wait for build (~3-5 minutes)
3. Copy your frontend URL: `https://medlearn-frontend.onrender.com`

---

## STEP 6: Verify Deployment (5 minutes)

### Test Backend API
```powershell
# Test server is running
curl https://medlearn-backend.onrender.com/api/health

# Test database connection
curl https://medlearn-backend.onrender.com/api/courses
```

### Test Frontend
1. Open https://medlearn-frontend.onrender.com
2. Verify page loads (no 404 errors)
3. Check browser console (F12) for errors
4. Test signup/login
5. Browse courses
6. Access admin panel (if you set up admin user)

### Check Logs
- **Backend**: Render → medlearn-backend → Logs
- **Frontend**: Render → medlearn-frontend → Logs
- Look for any errors or warnings

---

## STEP 7: Update Webhook URLs (5 minutes)

### Stripe Webhook
1. Go to Stripe Dashboard
2. Developers → Webhooks
3. Add endpoint: `https://medlearn-backend.onrender.com/api/payments/stripe-webhook`
4. Events: payment_intent.succeeded, payment_intent.payment_failed
5. Copy Signing Secret to `backend/.env`: `STRIPE_WEBHOOK_SECRET=...`

### Razorpay Webhook
1. Go to Razorpay Dashboard
2. Settings → Webhooks
3. Add webhook: `https://medlearn-backend.onrender.com/api/payments/razorpay-webhook`
4. Events: payment.authorized, payment.failed
5. Copy Secret to `backend/.env`

### Google OAuth Redirect URI
1. Go to Google Cloud Console
2. Credentials → OAuth 2.0 Client
3. Add Authorized Redirect URIs:
   - `https://medlearn-frontend.onrender.com/login`
   - `https://medlearn-backend.onrender.com/api/auth/google/callback`

### Update .env Files
```powershell
# Edit backend/.env
notepad d:\AI\medical\backend\.env

# Add:
STRIPE_WEBHOOK_SECRET=whsec_...
RAZORPAY_WEBHOOK_SECRET=...
FRONTEND_URL=https://medlearn-frontend.onrender.com
BACKEND_URL=https://medlearn-backend.onrender.com
```

---

## STEP 8: Redeploy with Updated URLs

```powershell
cd d:\AI\medical

# Commit changes
git add .
git commit -m "Update environment URLs for production"
git push origin main
```

Render will automatically redeploy when you push to main.

---

## 🎉 YOU'RE LIVE!

**Frontend**: https://medlearn-frontend.onrender.com
**Backend API**: https://medlearn-backend.onrender.com

---

## ✅ Verification Checklist

- [ ] MongoDB Atlas cluster created and connected
- [ ] GitHub repository pushed with 78 files
- [ ] All API keys collected and added to backend .env
- [ ] Backend deployed to Render and running
- [ ] Frontend deployed to Render and loading
- [ ] Signup/login works
- [ ] Can view courses
- [ ] Can enroll in course
- [ ] Payment button appears
- [ ] AI chatbot responds
- [ ] Admin panel accessible
- [ ] No console errors (F12)
- [ ] Webhook URLs updated

---

## 🔧 Troubleshooting

### Backend Shows "504 Service Unavailable"
- Check Render logs (might still be building)
- Verify MongoDB URI is correct
- Verify all environment variables are set
- Wait 3-5 minutes for cold start

### Frontend Shows Blank Page
- Check browser console (F12)
- Verify VITE_API_URL is correct
- Check Render frontend logs
- Try hard refresh (Ctrl+Shift+R)

### Payment Not Working
- Verify Stripe/Razorpay keys in .env
- Check webhook endpoint in payment dashboard
- Verify webhook secret is set
- Check backend logs for payment errors

### Database Connection Error
- Verify MongoDB URI syntax
- Verify IP whitelist includes Render IPs
- Check database user password
- Try connecting locally first

### API Returns 500 Error
- Check Render backend logs
- Verify all environment variables set
- Verify database connection
- Check for syntax errors

---

## 📞 Next Steps

1. **Monitor logs** regularly on Render dashboard
2. **Test all features** thoroughly
3. **Get user feedback** and iterate
4. **Setup monitoring** (Render alerts)
5. **Plan scaling** (upgrade as needed)

---

## 💰 Cost Estimate

| Service | Free Tier | Cost After |
|---------|-----------|-----------|
| Render (Backend) | 750 hrs/mo | $7/mo |
| Render (Frontend) | ∞ | Free |
| MongoDB Atlas | 512 MB | Free up to 10 GB |
| Stripe | Free | 2.9% + $0.30/transaction |
| OpenAI | — | ~$5-20/mo |
| SendGrid | 100 emails/day | Free up to 5k/mo |
| Twilio | $15 credit | $0.0075 per SMS |
| Firebase | Free | Varies |
| Google OAuth | Free | Free |

**Estimated first month: $12-50** (depending on usage)

---

**Questions? Check `docs/DEPLOYMENT.md` for more detailed troubleshooting.**
