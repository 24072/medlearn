# STEP 6: TEST DEPLOYMENT - LIVE CHECKLIST

**Time**: 5 minutes
**Status**: Ready (do this after Step 5)

---

## 📋 YOUR TASK

Verify that both backend and frontend are working correctly.

---

## ✅ BACKEND TEST - 1 minute

### Test 1: Health Check
1. [ ] Open PowerShell
2. [ ] Run:
   ```powershell
   curl https://medlearn-backend.onrender.com/api/health
   ```
3. [ ] Should return: `{"status":"ok"}`

### Test 2: Check Logs
1. [ ] Go to: https://render.com/dashboard
2. [ ] Click "medlearn-backend" service
3. [ ] Click "Logs" tab
4. [ ] Look for errors
5. [ ] Should see startup messages
6. [ ] Should NOT see any red errors

---

## ✅ FRONTEND TEST - 2 minutes

### Test 1: Load Homepage
1. [ ] Open browser
2. [ ] Go to: `https://medlearn-frontend.onrender.com`
3. [ ] Should see:
   - [ ] MedLearn logo/title
   - [ ] Navigation bar
   - [ ] Hero section
   - [ ] Courses section
   - [ ] No 404 errors

### Test 2: Check Console
1. [ ] Press F12 to open developer tools
2. [ ] Go to "Console" tab
3. [ ] Should be CLEAN (no red errors)
4. [ ] May have some warnings (okay)
5. [ ] NO errors like:
   - "Failed to fetch"
   - "CORS error"
   - "Cannot read property"

### Test 3: Try Navigation
1. [ ] Click "Courses" in navbar
   - [ ] Should load courses page
   - [ ] Should see courses list (or loading state)

2. [ ] Click "Login"
   - [ ] Should show login form

3. [ ] Click "Dashboard"
   - [ ] Should redirect to login (expected)

4. [ ] Check for any console errors

---

## ✅ INTEGRATION TEST - 2 minutes

### Test 1: Signup Flow
1. [ ] Click "Login" in navbar
2. [ ] Click "Sign up" link
3. [ ] Fill signup form:
   - Name: Test User
   - Email: test@example.com
   - Password: TestPassword123
4. [ ] Click "Sign up"
5. [ ] Check browser console for errors
6. [ ] Should either succeed or show clear error

### Test 2: View Courses
1. [ ] Go to "Courses" page
2. [ ] Should load courses
3. [ ] Can click "View Course" button
4. [ ] Course details should load

### Test 3: Check API Connection
1. [ ] Open browser console (F12)
2. [ ] Go to "Network" tab
3. [ ] Refresh page
4. [ ] Look for API requests
5. [ ] Click on request to `/api/courses`
6. [ ] Should see response status 200
7. [ ] Should see course data in response

---

## 📊 TEST RESULTS

### Backend ✅
- [ ] Health check responds
- [ ] Logs show no critical errors
- [ ] Endpoints return data

### Frontend ✅
- [ ] Homepage loads
- [ ] No console errors
- [ ] Navigation works
- [ ] Can load courses
- [ ] Can access forms

### Integration ✅
- [ ] Frontend connects to backend
- [ ] API requests succeed
- [ ] Data displays correctly

---

## 🆘 COMMON ISSUES & FIXES

**Issue: "Failed to fetch" error in console**
- Problem: Frontend can't reach backend API
- Solution: Check VITE_API_URL environment variable
- Should be: `https://medlearn-backend.onrender.com`

**Issue: Blank page or 404**
- Problem: Frontend didn't build correctly
- Solution: 
  - Check Render frontend logs
  - Verify build command: `cd frontend && npm install && npm run build`
  - Add rewrite rule (see Step 5)

**Issue: Cors error in console**
- Problem: Backend doesn't allow frontend origin
- Solution: Check backend FRONTEND_URL environment variable
- Should be: `https://medlearn-frontend.onrender.com`

**Issue: Signup fails**
- Problem: Backend API error or database issue
- Solution:
  - Check backend logs
  - Verify MONGO_URI is correct
  - Try simple action first (like loading courses)

---

## ⚠️ EXPECTED BEHAVIORS

These are NORMAL and don't indicate problems:

✅ Signup/login redirects (authentication flow)
✅ Loading spinners appear (data fetching)
✅ Some console warnings (frameworks use these)
✅ Images might not load (not configured yet)
✅ Payments disabled (needs Stripe setup)

---

## 🎯 AFTER YOU COMPLETE STEP 6

- [ ] Both backend and frontend are running
- [ ] No critical errors in logs or console
- [ ] Can access website at `https://medlearn-frontend.onrender.com`
- [ ] Basic features work (navigation, courses load)
- [ ] Ready for **STEP 7: Configure Webhooks**

---

**NEXT**: Continue to **STEP 7: Configure Webhooks** (5 minutes)
