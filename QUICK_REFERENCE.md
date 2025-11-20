# 🚀 QUICK DEPLOYMENT REFERENCE CARD

## 5-SECOND SUMMARY
```
✅ Code: Complete (78 files)
✅ Git: Initialized
✅ Docs: Ready
⏭️ Next: Push to GitHub → MongoDB → API Keys → Render Deploy
⏱️ Time: 50 minutes to live
```

---

## STEP 1: GITHUB (5 min)
```powershell
cd d:\AI\medical
git remote add origin https://github.com/YOUR_USERNAME/medlearn.git
git branch -M main
git push -u origin main
```

**Then:** Create account at github.com if needed

---

## STEP 2: MONGODB (5 min)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create FREE cluster
3. Create user: `medlearn` / password
4. Whitelist IP: `0.0.0.0/0`
5. Get connection string
6. Update `backend/.env`:
```
MONGO_URI=mongodb+srv://medlearn:PASSWORD@cluster-name.mongodb.net/medlearn?retryWrites=true&w=majority
```

---

## STEP 3: API KEYS (10 min)

| Service | Get Key | Where to Put |
|---------|---------|-------------|
| **Stripe** | stripe.com/dashboard | STRIPE_SECRET_KEY |
| **OpenAI** | platform.openai.com | OPENAI_API_KEY |
| **SendGrid** | sendgrid.com | SENDGRID_API_KEY |
| **Twilio** | twilio.com | TWILIO_ACCOUNT_SID |
| **Firebase** | firebase.google.com | FIREBASE_PROJECT_ID |
| **Google** | console.cloud.google.com | GOOGLE_CLIENT_ID |

**Put all in:** `backend/.env`

---

## STEP 4: DEPLOY BACKEND (10 min)
1. Go to https://render.com
2. Click "New +" → Web Service
3. Select: `medlearn` repository
4. **Name**: `medlearn-backend`
5. **Build**: `npm install`
6. **Start**: `npm run start:prod`
7. **Add all .env variables**
8. Click "Create"
9. Copy URL: `https://medlearn-backend.onrender.com`

---

## STEP 5: DEPLOY FRONTEND (10 min)
1. Render dashboard → "New +" → Static Site
2. Select: `medlearn` repository
3. **Name**: `medlearn-frontend`
4. **Build**: `cd frontend && npm install && npm run build`
5. **Publish**: `frontend/dist`
6. **Add env vars**:
   - `VITE_API_URL=https://medlearn-backend.onrender.com`
   - `VITE_GOOGLE_CLIENT_ID=...`
   - `VITE_STRIPE_PUBLIC_KEY=...`
7. Click "Create"
8. Copy URL: `https://medlearn-frontend.onrender.com`

---

## STEP 6: TEST (5 min)
```powershell
# Test backend API
curl https://medlearn-backend.onrender.com/api/health

# Then visit in browser
https://medlearn-frontend.onrender.com
```

✅ Frontend loads?
✅ No console errors (F12)?
✅ Can click signup?

---

## STEP 7: WEBHOOKS (5 min)

**Update backend/.env:**
```
FRONTEND_URL=https://medlearn-frontend.onrender.com
BACKEND_URL=https://medlearn-backend.onrender.com
```

**Stripe:**
- Dashboard → Webhooks → Add
- URL: `https://medlearn-backend.onrender.com/api/payments/stripe-webhook`

**Google OAuth:**
- Cloud Console → Credentials
- Add redirect: `https://medlearn-frontend.onrender.com/login`

**Push changes:**
```powershell
cd d:\AI\medical
git add .
git commit -m "Deploy: Update production URLs"
git push
```

---

## ⏱️ TIMELINE
- Step 1: 5 min
- Step 2: 5 min
- Step 3: 10 min
- Step 4: 10 min (includes wait time)
- Step 5: 10 min (includes wait time)
- Step 6: 5 min
- Step 7: 5 min
- **TOTAL: 50 minutes**

---

## 🎯 YOUR LIVE URLS WILL BE
```
🌐 Frontend: https://medlearn-frontend.onrender.com
🔌 Backend: https://medlearn-backend.onrender.com
```

---

## 📖 DETAILED GUIDES
- `DEPLOYMENT_INSTRUCTIONS.md` - Step-by-step (full details)
- `DEPLOYMENT_STATUS.md` - Checklist & overview
- `RENDER_DEPLOYMENT.md` - Render-specific help
- `docs/DEPLOYMENT.md` - 6 deployment platforms

---

## 🆘 STUCK?
1. Check `DEPLOYMENT_INSTRUCTIONS.md` Step 8 (Troubleshooting)
2. Check Render logs (Render Dashboard → Logs)
3. Check browser console (F12)
4. Verify all .env variables are set

---

## ✨ AFTER LAUNCH
1. Monitor logs
2. Test all features
3. Get user feedback
4. Plan next features
5. Setup alerts

---

**START HERE:** Follow DEPLOYMENT_INSTRUCTIONS.md 👇
