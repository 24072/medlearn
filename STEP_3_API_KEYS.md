# STEP 3: COLLECT API KEYS - LIVE CHECKLIST

**Time**: 10 minutes
**Status**: Ready (do this after Step 2)

---

## 📋 YOUR TASK

Get free API keys from 6 services. All have free tiers!

---

## ✅ CHECKLIST - COLLECT 6 KEYS

### 1. STRIPE (Payment Processing) - 2 minutes
- [ ] Go to: https://stripe.com
- [ ] Sign up or login
- [ ] Dashboard → Developers → API Keys
- [ ] Copy **Publishable Key** (starts with `pk_test_`)
- [ ] Copy **Secret Key** (starts with `sk_test_`)
- [ ] Add to `backend/.env`:
  ```
  STRIPE_PUBLIC_KEY=pk_test_...
  STRIPE_SECRET_KEY=sk_test_...
  ```

### 2. OPENAI (AI Chatbot) - 2 minutes
- [ ] Go to: https://platform.openai.com
- [ ] Sign up or login
- [ ] Go to: Settings → Billing → Overview
- [ ] **Add payment method** (credit card)
- [ ] Go to: API Keys
- [ ] Click "Create new secret key"
- [ ] **COPY** the key (starts with `sk-`)
- [ ] Add to `backend/.env`:
  ```
  OPENAI_API_KEY=sk-...
  ```

### 3. SENDGRID (Email Notifications) - 2 minutes
- [ ] Go to: https://sendgrid.com
- [ ] Sign up (FREE tier available)
- [ ] Go to: Settings → API Keys
- [ ] Click "Create API Key"
- [ ] Name it "medlearn"
- [ ] Select "Full Access"
- [ ] **COPY** the key (starts with `SG.`)
- [ ] Add to `backend/.env`:
  ```
  SENDGRID_API_KEY=SG...
  SENDGRID_FROM_EMAIL=noreply@yourdomain.com
  ```

### 4. TWILIO (SMS Notifications) - 2 minutes
- [ ] Go to: https://www.twilio.com
- [ ] Sign up ($15 free credit)
- [ ] Console Dashboard → Account SID & Auth Token
- [ ] **COPY** Account SID
- [ ] **COPY** Auth Token
- [ ] Go to: Phone Numbers → Buy a Number
- [ ] Select your country and buy a number (~$1)
- [ ] Add to `backend/.env`:
  ```
  TWILIO_ACCOUNT_SID=AC...
  TWILIO_AUTH_TOKEN=...
  TWILIO_PHONE_NUMBER=+1...
  ```

### 5. FIREBASE (Push Notifications) - 2 minutes
- [ ] Go to: https://firebase.google.com
- [ ] Sign up (FREE)
- [ ] Click "Create Project"
- [ ] Project name: `medlearn`
- [ ] Accept terms, click "Create"
- [ ] Go to: Project Settings (gear icon)
- [ ] Service Accounts tab
- [ ] Click "Generate New Private Key"
- [ ] **SAVE** the JSON file
- [ ] Open JSON file and get:
  ```
  FIREBASE_PROJECT_ID=...
  FIREBASE_PRIVATE_KEY=...
  FIREBASE_CLIENT_EMAIL=...
  ```
- [ ] Add to `backend/.env`

### 6. GOOGLE OAUTH (Social Login) - 2 minutes
- [ ] Go to: https://console.cloud.google.com
- [ ] Create new project
- [ ] Project name: `medlearn`
- [ ] Enable "Google+ API"
- [ ] Create OAuth 2.0 Credentials
- [ ] Type: Web Application
- [ ] Authorized redirect URIs:
  ```
  http://localhost:3000
  http://localhost:5000
  ```
- [ ] Click "Create"
- [ ] **COPY** Client ID and Client Secret
- [ ] Add to `backend/.env`:
  ```
  GOOGLE_CLIENT_ID=...
  GOOGLE_CLIENT_SECRET=...
  ```

---

## 📝 YOUR FINAL backend/.env SHOULD LOOK LIKE

```env
# Database
MONGO_URI=mongodb+srv://medlearn:PASSWORD@cluster-name.mongodb.net/medlearn?retryWrites=true&w=majority

# Server
NODE_ENV=production
PORT=5000

# JWT
JWT_SECRET=medlearn-secret-key-change-in-production

# Stripe
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# OpenAI
OPENAI_API_KEY=sk-...

# SendGrid
SENDGRID_API_KEY=SG...
SENDGRID_FROM_EMAIL=noreply@yourdomain.com

# Twilio
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...

# Firebase
FIREBASE_PROJECT_ID=...
FIREBASE_PRIVATE_KEY=...
FIREBASE_CLIENT_EMAIL=...

# Google OAuth
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# URLs (will update after deployment)
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000
```

---

## ✅ AFTER YOU COMPLETE STEP 3

- [ ] All 6 API keys collected
- [ ] All keys added to `backend/.env`
- [ ] File saved
- [ ] Ready for **STEP 4: Deploy Backend to Render**

---

## 💡 TIPS

- Some services like OpenAI require payment method even for free tier
- You won't be charged unless you exceed free tier limits
- API keys are sensitive - never commit them to GitHub (we use .env files to prevent this)
- All services have free tiers sufficient for testing

---

**NEXT**: Continue to **STEP 4: Deploy Backend to Render** (10 minutes)
