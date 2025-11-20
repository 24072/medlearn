# STEP 5: DEPLOY FRONTEND TO RENDER - LIVE CHECKLIST

**Time**: 10 minutes
**Status**: Ready (do this after Step 4)

---

## 📋 YOUR TASK

Deploy your React frontend to Render.com (it's completely FREE!)

---

## ✅ CHECKLIST - DO THESE IN ORDER

### A. Create Static Site - 1 minute
1. [ ] Go to: https://render.com/dashboard
2. [ ] Click "New +" button (top right)
3. [ ] Select "Static Site"
4. [ ] You should see "medlearn" repository in list
5. [ ] Click "Connect"

### B. Configure Frontend Service - 5 minutes
1. [ ] Fill in the form:
   - **Name**: `medlearn-frontend`
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`
   - **Branch**: `main`

2. [ ] Click "Advanced"
3. [ ] Add Environment Variables (from Step 3):

```
VITE_API_URL = https://medlearn-backend.onrender.com
VITE_GOOGLE_CLIENT_ID = ...
VITE_STRIPE_PUBLIC_KEY = pk_test_...
VITE_RAZORPAY_KEY_ID = (from Step 3 if you have it)
VITE_FIREBASE_API_KEY = ...
VITE_FIREBASE_AUTH_DOMAIN = ...
VITE_FIREBASE_PROJECT_ID = ...
VITE_FIREBASE_STORAGE_BUCKET = ...
VITE_FIREBASE_MESSAGING_SENDER_ID = ...
VITE_FIREBASE_APP_ID = ...
```

### C. Deploy - 1 minute
1. [ ] Click "Create Static Site"
2. [ ] Render will show "Building..."
3. [ ] Wait 3-5 minutes for build and deploy
4. [ ] You'll see "Build published" when done
5. [ ] **COPY** your frontend URL (example: `https://medlearn-frontend.onrender.com`)

### D. Configure Redirects (for React Router) - 1 minute
1. [ ] After deployment, click your site in Render dashboard
2. [ ] Go to "Settings"
3. [ ] Find "Rewrites and Redirects"
4. [ ] Add rewrite rule:
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Status Code**: `200`
5. [ ] Click "Save"
6. [ ] Site will redeploy automatically

---

## 🎯 AFTER YOU COMPLETE STEP 5

- [ ] Frontend deployed to Render
- [ ] Site shows "Published" (green status)
- [ ] Frontend URL noted down: `https://medlearn-frontend.onrender.com`
- [ ] Can access the website
- [ ] Ready for **STEP 6: Test Deployment**

---

## 🆘 HAVING ISSUES?

**"Build failed"**
- Check logs for errors
- Common: Missing VITE_API_URL variable
- Make sure it points to your backend URL

**"Blank white page"**
- Check browser console (F12)
- Likely: VITE_API_URL is wrong
- Should be: `https://medlearn-backend.onrender.com`

**"Can't connect to API"**
- Verify VITE_API_URL is correct
- Make sure backend is running (check Step 4)
- Check browser console for CORS errors

**"Page not found after refresh"**
- Add the rewrite rules (Step D above)
- This is required for React Router

---

## ✅ SUCCESS LOOKS LIKE

- ✅ Static Site showing "Published" (green status)
- ✅ URL like: `https://medlearn-frontend.onrender.com`
- ✅ Can open URL in browser
- ✅ Page loads without 404 error
- ✅ No errors in browser console (F12)

---

## 🌐 VIEW YOUR WEBSITE NOW!

Open in browser: `https://medlearn-frontend.onrender.com`

You should see:
- MedLearn homepage
- Navbar with navigation
- Can click through pages
- No console errors (F12)

---

**NEXT**: Continue to **STEP 6: Test Everything** (5 minutes)
