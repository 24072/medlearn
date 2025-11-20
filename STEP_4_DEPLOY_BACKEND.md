# STEP 4: DEPLOY BACKEND TO RENDER - LIVE CHECKLIST

**Time**: 10 minutes
**Status**: Ready (do this after Step 3)

---

## 📋 YOUR TASK

Deploy your Express.js backend API to Render.com (it's free!)

---

## ✅ CHECKLIST - DO THESE IN ORDER

### A. Create Render Account - 1 minute
- [ ] Go to: https://render.com
- [ ] Sign up with GitHub (use your GitHub account)
- [ ] Authorize Render to access GitHub
- [ ] You'll be logged in

### B. Create Web Service - 1 minute
1. [ ] Click "New +" button (top right)
2. [ ] Select "Web Service"
3. [ ] You'll see "Connect a repository"
4. [ ] **IMPORTANT**: If you don't see your GitHub repo list:
   - Click "Configure account"
   - Select "medlearn" repository
   - Click "Connect"

### C. Configure Backend Service - 5 minutes
1. [ ] Select your `medlearn` repository
2. [ ] Click "Connect"
3. [ ] Fill in the form:
   - **Name**: `medlearn-backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm run start:prod`
   - **Branch**: `main`

### D. Add Environment Variables - 3 minutes
1. [ ] Click "Advanced" (expand)
2. [ ] Click "Add Environment Variable"
3. [ ] Add ALL your API keys from Step 3:

**Copy each line, paste into Render form:**
```
MONGO_URI = mongodb+srv://medlearn:PASSWORD@...
NODE_ENV = production
PORT = 5000
JWT_SECRET = medlearn-secret-key
STRIPE_PUBLIC_KEY = pk_test_...
STRIPE_SECRET_KEY = sk_test_...
OPENAI_API_KEY = sk-...
SENDGRID_API_KEY = SG...
SENDGRID_FROM_EMAIL = noreply@yourdomain.com
TWILIO_ACCOUNT_SID = AC...
TWILIO_AUTH_TOKEN = ...
TWILIO_PHONE_NUMBER = +1...
FIREBASE_PROJECT_ID = ...
FIREBASE_PRIVATE_KEY = ...
FIREBASE_CLIENT_EMAIL = ...
GOOGLE_CLIENT_ID = ...
GOOGLE_CLIENT_SECRET = ...
FRONTEND_URL = https://medlearn-frontend.onrender.com
BACKEND_URL = https://medlearn-backend.onrender.com
```

### E. Deploy - 1 minute
1. [ ] Click "Create Web Service"
2. [ ] Render will show "Building..."
3. [ ] Wait 2-3 minutes for deployment
4. [ ] You'll see a green checkmark when done
5. [ ] **COPY** your backend URL (example: `https://medlearn-backend.onrender.com`)

---

## 🎯 AFTER YOU COMPLETE STEP 4

- [ ] Backend deployed to Render
- [ ] Service shows green status
- [ ] Backend URL noted down: `https://medlearn-backend.onrender.com`
- [ ] Ready for **STEP 5: Deploy Frontend to Render**

---

## 🆘 HAVING ISSUES?

**"Build failed"**
- Check logs (Render shows them)
- Common issue: Missing environment variable
- Make sure MONGO_URI is correct

**"Service won't stay running"**
- Check for errors in logs
- Verify all environment variables are set
- Wait 5 minutes for cold start

**"Can't see my GitHub repo"**
- Go to Render Settings
- Reconnect GitHub account
- Try again

---

## ✅ SUCCESS LOOKS LIKE

- ✅ Web Service showing "Running" (green status)
- ✅ URL like: `https://medlearn-backend.onrender.com`
- ✅ Logs show no critical errors
- ✅ Can test endpoint (next step)

---

## 🧪 OPTIONAL: TEST BACKEND

Once deployed, you can test if it's working:

Open PowerShell and run:
```powershell
curl https://medlearn-backend.onrender.com/api/health
```

Should return: `{"status":"ok"}`

---

**NEXT**: Continue to **STEP 5: Deploy Frontend to Render** (10 minutes)
