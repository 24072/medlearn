# STEP 2: SETUP MONGODB ATLAS - LIVE CHECKLIST

**Time**: 5 minutes
**Status**: Ready (do this after Step 1)

---

## 📋 YOUR TASK

Create a free MongoDB database in the cloud that your backend will use.

---

## ✅ CHECKLIST - DO THESE IN ORDER

### A. Create MongoDB Account - 1 minute
- [ ] Go to: https://www.mongodb.com/cloud/atlas
- [ ] Click "Create Account" (or Sign In if you have one)
- [ ] Sign up with email and password
- [ ] Verify email

### B. Create Free Cluster - 2 minutes
1. [ ] After login, click "Create a Deployment"
2. [ ] Select **FREE** (M0 Sandbox)
3. [ ] **Cluster Name**: `medlearn-prod`
4. [ ] **Region**: Choose closest to you (us-east-1 if in USA)
5. [ ] Click "Create Deployment"
6. [ ] Wait 2-3 minutes for cluster to initialize

### C. Create Database User - 1 minute
1. [ ] Once cluster is ready, click "Database Access"
2. [ ] Click "Add New Database User"
3. [ ] **Username**: `medlearn`
4. [ ] **Password**: Click "Autogenerate Secure Password"
5. [ ] **COPY AND SAVE** this password (you'll need it!)
6. [ ] **Built-in Role**: Select "Atlas Admin"
7. [ ] Click "Add User"

### D. Allow IP Access - 1 minute
1. [ ] Click "Network Access"
2. [ ] Click "Add IP Address"
3. [ ] Paste: `0.0.0.0/0` (allows all IPs - okay for development)
4. [ ] Click "Confirm"

### E. Get Connection String - 1 minute
1. [ ] Go to "Databases" tab
2. [ ] Click "Connect" on your cluster
3. [ ] Click "Drivers" (NOT Mongosh)
4. [ ] Select **Node.js** 
5. [ ] Select version **4.0 or later**
6. [ ] **COPY** the connection string
7. [ ] Example: `mongodb+srv://medlearn:PASSWORD@medlearn-prod.xxxxx.mongodb.net/myFirstDatabase?retryWrites=true&w=majority`

### F. Update Your .env File - 1 minute

1. [ ] Open: `d:\AI\medical\backend\.env` in a text editor (Notepad)
2. [ ] Find line: `MONGODB_URI=mongodb://localhost:27017/medical-platform`
3. [ ] Replace with your connection string from Step E
4. [ ] Replace `PASSWORD` with the password you saved
5. [ ] Replace `myFirstDatabase` with `medlearn`
6. [ ] Save the file

**Final example:**
```
MONGODB_URI=mongodb+srv://medlearn:YOUR_PASSWORD@medlearn-prod.xxxxx.mongodb.net/medlearn?retryWrites=true&w=majority
```

---

## 🎯 AFTER YOU COMPLETE STEP 2

- [ ] MongoDB cluster created and running
- [ ] Database user created
- [ ] Connection string in your backend/.env
- [ ] Ready for **STEP 3: Collect API Keys**

---

## 🆘 HAVING ISSUES?

**"Cluster not initializing"**
- Wait 3-5 minutes, then refresh
- Check email for status updates

**"Can't get connection string"**
- Make sure cluster is in "Running" status
- Try clicking "Connect" again

**"Password not working"**
- Make sure you copied it correctly (no extra spaces)
- Symbols like @ need to be URL encoded

---

## ✅ SUCCESS LOOKS LIKE

- ✅ Cluster showing "Running" status
- ✅ Database user created
- ✅ Connection string saved in backend/.env
- ✅ Can see `medlearn` in database list

---

**NEXT**: Continue to **STEP 3: Collect API Keys** (10 minutes)
