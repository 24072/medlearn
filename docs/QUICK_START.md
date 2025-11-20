# Quick Start Guide - MedLearn Platform

Get MedLearn running in 5 minutes!

## Prerequisites Checklist
- [ ] Node.js 18+ installed
- [ ] MongoDB installed or MongoDB Atlas account
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

---

## Option 1: Docker (Easiest - 2 minutes)

```bash
# Clone project
git clone <repo-url> && cd medical

# Start all services
cd docker
docker-compose up

# Wait for services to start (1-2 minutes)
# Access:
# - Frontend: http://localhost:3000
# - Backend: http://localhost:5000
```

**Done!** Your platform is running.

### Seed Sample Data
```bash
docker exec medical-backend npm run seed

# Login with:
# Email: rajesh@medlearn.com
# Password: password123
```

---

## Option 2: Local Development (5 minutes)

### Backend Setup

```bash
# Clone and navigate
git clone <repo-url> && cd medical/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
# Minimum required:
# - MONGODB_URI=mongodb://localhost:27017/medical-platform
# - JWT_SECRET=your-super-secret-key-here-32-chars-min

# Start server (requires MongoDB running)
npm run dev

# Server starts on http://localhost:5000
```

### MongoDB Setup

**Option A: Local MongoDB**
```bash
# macOS
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo apt-get install -y mongodb
sudo systemctl start mongodb

# Windows - Download from https://www.mongodb.com/try/download/community
```

**Option B: MongoDB Atlas (Cloud)**
```
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Add to MONGODB_URI in .env
```

### Frontend Setup (New Terminal)

```bash
# Navigate to frontend
cd medical/frontend

# Install dependencies
npm install

# Start dev server
npm run dev

# Frontend starts on http://localhost:3000
```

---

## Initial Setup Steps

### 1. Create Admin Account

Via Frontend UI:
```
1. Click "Sign Up"
2. Enter details:
   - Name: Your Name
   - Email: your-email@example.com
   - Password: Strong password
   - Role: admin (during signup)
3. Click "Create Account"
```

Or Via CLI (Backend):
```bash
cd backend
npm run seed  # Creates demo admin user
```

### 2. Verify Setup

Frontend should show:
```
✓ Landing page loads
✓ Navigation visible
✓ Login/Signup buttons clickable
```

Backend should show:
```
✓ Server running on port 5000
✓ MongoDB connected
✓ Routes loaded
```

### 3. Login & Explore

```
Email: rajesh@medlearn.com
Password: password123
```

After login, explore:
- **Dashboard** - View stats
- **Courses** - Browse course catalog
- **Profile** - Edit user details
- **Admin Panel** (if admin) - Manage platform

---

## Useful Commands

### Backend
```bash
npm run dev       # Start with auto-reload
npm start         # Production mode
npm test          # Run tests
npm run seed      # Seed sample data
npm run lint      # Check code style
```

### Frontend
```bash
npm run dev       # Development server with HMR
npm run build     # Create optimized build
npm run preview   # Preview production build
npm run lint      # Check code style
```

### Docker
```bash
docker-compose up              # Start services
docker-compose up --build      # Rebuild & start
docker-compose down            # Stop services
docker-compose logs -f         # View logs
```

---

## Database Seeding

Sample data is automatically created when you run:

```bash
npm run seed

# Creates:
# - 4 sample users (student, doctor, tutor, admin)
# - 4 sample courses
# - 1000+ demo records
```

**Default Users:**
```
Doctor/Tutor:
  Email: rajesh@medlearn.com
  Password: password123

Admin:
  Email: admin@medlearn.com
  Password: password123

Student:
  Email: arun@student.com
  Password: password123
```

---

## Environment Variables

### Backend (.env)

```
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/medical-platform

# Authentication
JWT_SECRET=your-32-character-secret-key-here-min

# Optional APIs (for full features)
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
OPENAI_API_KEY=sk_...
GOOGLE_CLIENT_ID=...
```

### Frontend (create .env if using variables)

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=MedLearn
```

---

## Troubleshooting

### Problem: "Cannot connect to MongoDB"
**Solution:**
```bash
# Check if MongoDB is running
mongosh  # or mongo

# If not running:
brew services start mongodb-community  # macOS
sudo systemctl start mongodb           # Linux

# Or use MongoDB Atlas instead
```

### Problem: "Port 5000 already in use"
**Solution:**
```bash
# Change port in .env
PORT=5001

# Or kill process using port
lsof -ti:5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000   # Windows
```

### Problem: "Module not found" error
**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Or use npm ci (cleaner install)
npm ci
```

### Problem: "Frontend not connecting to backend"
**Solution:**
```bash
# Check CORS configuration in backend src/server.js
# Verify API_URL in frontend code
# Check network tab in browser DevTools

# Backend should show:
# ✓ Server running on port 5000
```

### Problem: "Docker containers won't start"
**Solution:**
```bash
# Remove old containers
docker-compose down -v

# Rebuild and start
docker-compose up --build

# Check logs
docker-compose logs backend
```

---

## Next Steps

After setup is complete:

1. **Explore Features**
   - Create courses
   - Enroll in courses
   - Take quizzes
   - View certificates

2. **Customize**
   - Edit color scheme in `tailwind.config.js`
   - Modify components in `src/components/`
   - Update API endpoints in `src/utils/api.js`

3. **Add Features**
   - Integrate payment gateways
   - Setup email notifications
   - Configure AI chatbot
   - Add 3D model viewer

4. **Deploy**
   - See DEPLOYMENT.md for options
   - Docker, AWS, Render, Vercel
   - Configure domain and SSL

---

## File Structure Quick Reference

```
medical/
├── frontend/src/
│   ├── pages/          # Page components
│   ├── components/     # Reusable components
│   ├── store/          # State management
│   ├── App.jsx         # Main app file
│   └── index.css       # Global styles
│
├── backend/src/
│   ├── routes/         # API endpoints
│   ├── controllers/    # Business logic
│   ├── models/         # Database schemas
│   ├── middleware/     # Auth, validators
│   └── server.js       # Server entry point
│
└── docker/
    ├── docker-compose.yml
    ├── Dockerfile.backend
    └── Dockerfile.frontend
```

---

## Getting Help

### Documentation
- [Full README](../README.md) - Complete project overview
- [API Docs](./API_DOCUMENTATION.md) - API reference
- [Deployment Guide](./DEPLOYMENT.md) - Deployment options

### Common Issues
```bash
# Check backend logs
npm run dev

# Check frontend console
Browser DevTools → Console tab

# Check Docker logs
docker-compose logs -f
```

### Support
- Email: support@medlearn.com
- GitHub Issues: [Create issue](https://github.com/medlearn/issues)

---

## Next: Deploy to Production

When ready to deploy:
1. Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
2. Choose platform (AWS, Render, Docker, etc.)
3. Configure domain and SSL
4. Set production environment variables
5. Run backups and monitoring

---

**Happy Learning! 🎓**

Built with ❤️ by MedLearn Team
