# STEP 7: CONFIGURE WEBHOOKS - FINAL CHECKLIST

**Time**: 5 minutes
**Status**: Ready (do this after Step 6)

---

## 📋 YOUR TASK

Connect payment gateways and auth services to your deployed backend so they know where to send notifications.

---

## ✅ CHECKLIST - DO THESE IN ORDER

### A. STRIPE WEBHOOK - 2 minutes

#### Step 1: Get Webhook URL
1. [ ] Go to your backend service in Render
2. [ ] Copy your backend URL: `https://medlearn-backend.onrender.com`
3. [ ] Webhook endpoint: `https://medlearn-backend.onrender.com/api/payments/stripe-webhook`

#### Step 2: Add Webhook in Stripe
1. [ ] Go to: https://dashboard.stripe.com/test/webhooks
2. [ ] Click "Add an endpoint"
3. [ ] Paste: `https://medlearn-backend.onrender.com/api/payments/stripe-webhook`
4. [ ] **Select events to send:**
   - [ ] `payment_intent.succeeded`
   - [ ] `payment_intent.payment_failed`
5. [ ] Click "Add endpoint"
6. [ ] You'll see "Signing secret" (starts with `whsec_`)
7. [ ] **COPY** the signing secret
8. [ ] Update `backend/.env`:
   ```
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

---

### B. GOOGLE OAUTH REDIRECT URI - 2 minutes

#### Step 1: Get Frontend URL
- [ ] Your frontend URL: `https://medlearn-frontend.onrender.com`
- [ ] Redirect path: `/auth/google/callback` or `/login`

#### Step 2: Update Google Cloud Console
1. [ ] Go to: https://console.cloud.google.com
2. [ ] Select your "medlearn" project
3. [ ] Go to: APIs & Services → Credentials
4. [ ] Click your OAuth 2.0 Client ID
5. [ ] In "Authorized redirect URIs" add:
   ```
   https://medlearn-frontend.onrender.com/login
   https://medlearn-frontend.onrender.com/auth/google/callback
   ```
6. [ ] Click "Save"

---

### C. UPDATE PRODUCTION URLS - 1 minute

Your backend needs to know the correct frontend and backend URLs:

1. [ ] Open PowerShell
2. [ ] Run:
   ```powershell
   cd d:\AI\medical
   ```

3. [ ] Edit `backend/.env`:
   ```powershell
   notepad backend\.env
   ```

4. [ ] Find these lines:
   ```
   FRONTEND_URL=http://localhost:3000
   BACKEND_URL=http://localhost:5000
   ```

5. [ ] Replace with:
   ```
   FRONTEND_URL=https://medlearn-frontend.onrender.com
   BACKEND_URL=https://medlearn-backend.onrender.com
   ```

6. [ ] Save and close

---

### D. COMMIT AND REDEPLOY - 1 minute

1. [ ] Run in PowerShell:
   ```powershell
   cd d:\AI\medical
   git add backend/.env
   git commit -m "Deploy: Update production URLs and webhook secrets"
   git push origin main
   ```

2. [ ] Go to Render dashboard
3. [ ] Both services should auto-redeploy
4. [ ] Wait for "Published" status (backend and frontend)

---

## 🎯 AFTER YOU COMPLETE STEP 7

- [ ] Stripe webhook configured
- [ ] Google OAuth redirect URIs updated
- [ ] Production URLs set in backend/.env
- [ ] Code pushed to GitHub
- [ ] Render services redeployed
- [ ] **✅ LIVE AND COMPLETE!**

---

## 🌐 YOUR LIVE PLATFORM

**Frontend**: https://medlearn-frontend.onrender.com
**Backend**: https://medlearn-backend.onrender.com
**Admin**: https://medlearn-frontend.onrender.com/admin

---

## ✨ FEATURES NOW LIVE

✅ Medical course browsing
✅ User authentication (Google OAuth)
✅ Student dashboard
✅ Course enrollment
✅ Interactive lessons
✅ Quiz system
✅ AI chatbot
✅ Payment processing (Stripe)
✅ Email notifications
✅ SMS notifications
✅ Push notifications
✅ Certificates
✅ Admin analytics
✅ Instructor management

---

## 📊 FINAL VERIFICATION

Go through this checklist:

### Functionality Tests
- [ ] Can signup/login
- [ ] Can browse courses
- [ ] Can enroll in course
- [ ] Can view lessons
- [ ] Can take quiz
- [ ] Can use AI chatbot
- [ ] Can view profile
- [ ] Admin can access dashboard

### Integration Tests
- [ ] Stripe payment button appears
- [ ] Email notifications configured
- [ ] SMS notifications configured
- [ ] Push notifications work
- [ ] Google login works

### Performance Tests
- [ ] Homepage loads in < 3 seconds
- [ ] API responses in < 1 second
- [ ] No console errors
- [ ] No backend errors in logs

---

## 🎉 DEPLOYMENT COMPLETE!

Congratulations! Your medical learning platform is now LIVE!

---

## 📞 NEXT STEPS

### Immediate (Today)
1. [ ] Test all features
2. [ ] Verify no errors in logs
3. [ ] Check payment processing
4. [ ] Test email/SMS notifications

### Short Term (This Week)
1. [ ] Create admin user
2. [ ] Add sample courses
3. [ ] Invite testers
4. [ ] Collect feedback
5. [ ] Fix any issues

### Medium Term (This Month)
1. [ ] Monitor usage and performance
2. [ ] Optimize slow endpoints
3. [ ] Add more courses
4. [ ] Get user feedback
5. [ ] Plan improvements

### Long Term (This Quarter)
1. [ ] Scale infrastructure as needed
2. [ ] Add new features
3. [ ] Expand to more users
4. [ ] Monitor costs
5. [ ] Plan next version

---

## 📈 MONITORING

### Check Backend Logs
1. [ ] Render dashboard → medlearn-backend
2. [ ] Logs tab - watch for errors
3. [ ] Set up alerts in Render

### Check Frontend Performance
1. [ ] Google Lighthouse
2. [ ] Render deployment logs
3. [ ] Monitor response times

### Database Monitoring
1. [ ] MongoDB Atlas dashboard
2. [ ] Check data growth
3. [ ] Monitor query performance

---

## 💡 HELPFUL RESOURCES

- **Stripe Documentation**: https://stripe.com/docs
- **MongoDB Atlas Help**: https://docs.mongodb.com/atlas
- **Render Docs**: https://render.com/docs
- **React Documentation**: https://react.dev
- **OpenAI API**: https://platform.openai.com/docs

---

## 🆘 HAVING ISSUES?

Check documentation files:
- `DEPLOYMENT_INSTRUCTIONS.md` - Detailed troubleshooting
- `docs/DEPLOYMENT.md` - Multi-platform options
- `docs/API_DOCUMENTATION.md` - API reference

---

**🎊 WELCOME TO YOUR LIVE MEDLEARN PLATFORM! 🎊**

You've successfully deployed a complete medical learning platform with:
- Full-stack application
- Cloud database
- Payment processing
- AI integration
- Notification system
- Admin dashboard
- User authentication

The hard part is done. Now enjoy building and scaling your platform!

---

**Questions?** Review the documentation or check error logs.

**Ready to grow?** Add more courses, get users, and iterate based on feedback.

**Celebrate!** 🎉 You just deployed a production platform!
