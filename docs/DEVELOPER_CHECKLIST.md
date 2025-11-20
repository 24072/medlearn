# 🚀 Developer Checklist - MedLearn Platform

Complete checklist for setting up and deploying the MedLearn platform.

---

## Pre-Development Setup

- [ ] Clone repository
- [ ] Read README.md and understand project scope
- [ ] Install Node.js 18+ (`node --version`)
- [ ] Install MongoDB locally or create Atlas account
- [ ] Install Git (`git --version`)
- [ ] Install Docker Desktop (optional but recommended)
- [ ] Get API keys from providers (optional for full features):
  - [ ] Stripe account and keys
  - [ ] Razorpay account and keys
  - [ ] OpenAI API key
  - [ ] Google OAuth credentials
  - [ ] AWS credentials (for deployment)

---

## Local Development - Backend

- [ ] Navigate to `backend/` directory
- [ ] Copy `.env.example` to `.env`
- [ ] Install dependencies: `npm install`
- [ ] Update `.env` with your configuration:
  - [ ] MONGODB_URI (local or Atlas)
  - [ ] JWT_SECRET (generate strong key)
  - [ ] NODE_ENV=development
  - [ ] PORT=5000
- [ ] Start MongoDB service
- [ ] Run server: `npm run dev`
- [ ] Verify output shows:
  - [ ] "✓ MongoDB connected successfully"
  - [ ] "Server running on port 5000"
- [ ] Test health endpoint: `curl http://localhost:5000/api/health`
- [ ] Run database seed: `npm run seed`
- [ ] Verify sample data created

---

## Local Development - Frontend

- [ ] Navigate to `frontend/` directory
- [ ] Install dependencies: `npm install`
- [ ] Create `.env` (optional, defaults work):
  - [ ] VITE_API_URL=http://localhost:5000/api
- [ ] Start dev server: `npm run dev`
- [ ] Verify output shows port 3000
- [ ] Open `http://localhost:3000` in browser
- [ ] Check landing page loads
- [ ] Test navigation to all pages
- [ ] Try login with seed credentials:
  - [ ] Email: rajesh@medlearn.com
  - [ ] Password: password123

---

## Core Features Testing

### Authentication
- [ ] Sign up new user
- [ ] Login with credentials
- [ ] Verify token is saved in localStorage
- [ ] Check profile page shows user data
- [ ] Test logout and redirect to login
- [ ] Test Google login (if configured)

### Courses
- [ ] View course list on landing page
- [ ] Search courses by keyword
- [ ] Filter by category and level
- [ ] Click course to view details
- [ ] Enroll in course (as logged-in student)
- [ ] Verify enrollment appears in profile
- [ ] Check enrolled courses dashboard

### Admin Panel
- [ ] Login as admin user
- [ ] Access /admin route
- [ ] View dashboard stats
- [ ] View users list
- [ ] View courses list
- [ ] Test admin-only access restrictions

### Responsive Design
- [ ] Test on mobile viewport (375px width)
- [ ] Test on tablet viewport (768px width)
- [ ] Test on desktop viewport (1920px width)
- [ ] Verify navigation hamburger menu works
- [ ] Check touch interactions work on mobile
- [ ] Verify images scale properly

### Performance
- [ ] Check Lighthouse score (target: >80)
- [ ] Verify API calls in Network tab
- [ ] Check console for JavaScript errors
- [ ] Monitor page load time (<3 seconds)
- [ ] Test with slow 3G throttling

---

## API Testing

### Setup Postman/Insomnia
- [ ] Import API collection
- [ ] Set base URL to `http://localhost:5000/api`
- [ ] Set JWT token in auth headers

### Test Key Endpoints
- [ ] POST /auth/signup - Create new user
- [ ] POST /auth/login - Login user
- [ ] GET /auth/verify - Verify token
- [ ] GET /courses - List courses (with filters)
- [ ] GET /courses/:id - Get course details
- [ ] POST /courses/:id/enroll - Enroll in course
- [ ] GET /quiz/:id - Get quiz questions
- [ ] POST /quiz/submit - Submit quiz answers
- [ ] POST /ai/ask - Test AI endpoint
- [ ] POST /payments/create-payment - Create payment
- [ ] GET /admin/dashboard - Get admin stats

---

## Database Verification

- [ ] Connect to MongoDB:
  ```bash
  mongosh "your-connection-string"
  ```
- [ ] Check database exists: `show dbs`
- [ ] Switch to medical-platform: `use medical-platform`
- [ ] View collections: `show collections`
- [ ] Check user count: `db.users.count()`
- [ ] Verify indexes: `db.courses.getIndexes()`
- [ ] Check data integrity:
  - [ ] All users have required fields
  - [ ] All courses have instructor references
  - [ ] Quiz data properly structured

---

## Code Quality

### Linting & Formatting
- [ ] Fix any linting errors: `npm run lint`
- [ ] Format code with Prettier
- [ ] Check console warnings
- [ ] Remove console.log statements (production code)
- [ ] Add comments for complex logic

### Security Review
- [ ] Never commit .env files
- [ ] Check no secrets in code
- [ ] Verify password hashing works
- [ ] Test JWT expiration
- [ ] Check CORS is configured correctly
- [ ] Verify rate limiting is active

### Code Organization
- [ ] Components are properly modularized
- [ ] Controllers handle only business logic
- [ ] Models define correct schemas
- [ ] Routes are properly organized
- [ ] Middleware is in correct order
- [ ] Utilities are reusable

---

## Docker Setup

- [ ] Install Docker Desktop
- [ ] Navigate to docker/ directory
- [ ] Build images: `docker-compose build`
- [ ] Start services: `docker-compose up`
- [ ] Wait for all services to start (1-2 minutes)
- [ ] Check logs: `docker-compose logs -f`
- [ ] Verify services running:
  - [ ] Frontend: http://localhost:3000
  - [ ] Backend: http://localhost:5000/api/health
  - [ ] MongoDB: localhost:27017
  - [ ] Redis: localhost:6379
- [ ] Test with seed data: `docker exec medical-backend npm run seed`
- [ ] Shutdown: `docker-compose down`

---

## Production Preparation

### Environment Configuration
- [ ] Create production .env file
- [ ] Set NODE_ENV=production
- [ ] Change MONGODB_URI to production database
- [ ] Generate new JWT_SECRET
- [ ] Add all required API keys:
  - [ ] STRIPE_PUBLIC_KEY
  - [ ] STRIPE_SECRET_KEY
  - [ ] OPENAI_API_KEY
  - [ ] GOOGLE_CLIENT_ID/SECRET
  - [ ] AWS credentials
  - [ ] Firebase credentials
- [ ] Set FRONTEND_URL to production domain
- [ ] Disable debug logging

### Database Preparation
- [ ] Setup MongoDB Atlas cluster
- [ ] Enable authentication
- [ ] Configure firewall rules
- [ ] Enable backups
- [ ] Test backup restoration
- [ ] Create indexes
- [ ] Monitor initial data load

### Frontend Build
- [ ] Run `npm run build` in frontend/
- [ ] Verify build completes without errors
- [ ] Check dist/ folder created with files
- [ ] Test production build locally: `npm run preview`
- [ ] Verify all routes work
- [ ] Check console for errors

### Backend Production Ready
- [ ] Install PM2: `npm install -g pm2`
- [ ] Create PM2 ecosystem.config.js
- [ ] Test start with PM2: `pm2 start src/server.js`
- [ ] Setup PM2 monitoring
- [ ] Configure PM2 auto-restart
- [ ] Test graceful shutdown

---

## Deployment (Choose One Option)

### Option 1: AWS EC2

- [ ] Launch EC2 instance (t3.medium)
- [ ] SSH into instance
- [ ] Install Node.js, MongoDB, Nginx
- [ ] Clone repository
- [ ] Setup backend with PM2
- [ ] Build and deploy frontend
- [ ] Configure Nginx as reverse proxy
- [ ] Setup SSL certificate (Let's Encrypt)
- [ ] Configure domain DNS
- [ ] Enable auto-scaling
- [ ] Setup CloudWatch monitoring
- [ ] Configure backups

### Option 2: Docker

- [ ] Build Docker images
- [ ] Push to Docker Hub/ECR
- [ ] Deploy on AWS ECS / Docker Swarm
- [ ] Configure load balancer
- [ ] Setup auto-scaling
- [ ] Configure health checks
- [ ] Enable logging and monitoring

### Option 3: Render.com

- [ ] Push code to GitHub
- [ ] Connect repository in Render
- [ ] Configure backend service:
  - [ ] Set build command
  - [ ] Set start command
  - [ ] Add environment variables
- [ ] Deploy backend
- [ ] Configure frontend service:
  - [ ] Set build command
  - [ ] Set publish directory (dist)
  - [ ] Add environment variables
- [ ] Deploy frontend
- [ ] Configure MongoDB Atlas
- [ ] Test all endpoints

---

## Post-Deployment Testing

### Critical Path Testing
- [ ] Frontend loads without errors
- [ ] Backend API responds
- [ ] Database connections work
- [ ] User can sign up
- [ ] User can login
- [ ] User can view courses
- [ ] User can enroll in course
- [ ] Admin can access dashboard
- [ ] Payments can be initiated
- [ ] AI chatbot responds

### Performance Testing
- [ ] Page load time < 3 seconds
- [ ] API response time < 500ms
- [ ] Database queries optimized
- [ ] No 404 errors for assets
- [ ] Images loading efficiently
- [ ] WebSocket connections stable

### Security Testing
- [ ] HTTPS is enforced
- [ ] JWT tokens work correctly
- [ ] CORS is properly configured
- [ ] Rate limiting is active
- [ ] Input validation works
- [ ] No sensitive data in logs

### Monitoring Setup
- [ ] Error tracking (Sentry) configured
- [ ] Performance monitoring active
- [ ] Database monitoring enabled
- [ ] Log aggregation setup
- [ ] Alerts configured
- [ ] Uptime monitoring enabled

---

## Documentation Review

- [ ] README.md is current
- [ ] API documentation is accurate
- [ ] Deployment guide is complete
- [ ] Architecture documentation is clear
- [ ] Code comments are present
- [ ] Setup guide has no errors

---

## User Acceptance Testing (UAT)

### Student User Journey
- [ ] Can browse courses
- [ ] Can search and filter courses
- [ ] Can view course details
- [ ] Can enroll in course
- [ ] Can start lessons
- [ ] Can take quiz
- [ ] Can view certificate
- [ ] Can use AI chatbot

### Instructor User Journey
- [ ] Can create course
- [ ] Can upload lessons
- [ ] Can create quizzes
- [ ] Can track students
- [ ] Can grade assignments
- [ ] Can view earnings
- [ ] Can schedule live classes

### Admin User Journey
- [ ] Can view dashboard
- [ ] Can manage users
- [ ] Can manage courses
- [ ] Can view analytics
- [ ] Can process refunds
- [ ] Can configure settings

---

## Launch Checklist

- [ ] All tests pass
- [ ] No critical bugs
- [ ] Documentation complete
- [ ] Backups configured
- [ ] Monitoring active
- [ ] Support email active
- [ ] Social media presence
- [ ] Press release prepared
- [ ] Beta users on-boarded
- [ ] Marketing materials ready

---

## Post-Launch (Week 1)

- [ ] Monitor error rates
- [ ] Track user sign-ups
- [ ] Monitor payment processing
- [ ] Check API performance
- [ ] Fix any reported bugs
- [ ] Respond to user feedback
- [ ] Update documentation
- [ ] Publish case studies
- [ ] Plan feature updates

---

## Ongoing Maintenance

### Weekly
- [ ] Check server logs
- [ ] Review error reports
- [ ] Check database size
- [ ] Verify backups completed
- [ ] Monitor API performance

### Monthly
- [ ] Security audit
- [ ] Database optimization
- [ ] Dependency updates
- [ ] Performance review
- [ ] User feedback analysis

### Quarterly
- [ ] Feature planning
- [ ] Architecture review
- [ ] Security penetration test
- [ ] Disaster recovery drill
- [ ] Capacity planning

---

## Useful Commands

```bash
# Backend
npm install                # Install dependencies
npm run dev               # Start with auto-reload
npm start                # Production start
npm test                 # Run tests
npm run seed            # Seed database
npm run lint            # Lint code

# Frontend
npm install              # Install dependencies
npm run dev             # Development server
npm run build           # Production build
npm run preview         # Preview build
npm run lint            # Lint code

# Docker
docker-compose up       # Start services
docker-compose down     # Stop services
docker-compose logs -f  # View logs
docker ps              # List containers
docker exec -it container npm run seed  # Run command in container

# MongoDB
mongosh                 # Connect to local MongoDB
show dbs               # List databases
use medical-platform  # Switch database
show collections      # List collections
db.users.find()      # View users
db.users.count()     # Count documents
```

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port already in use | Change PORT in .env or kill process |
| MongoDB connection error | Check MongoDB is running or Atlas URI |
| Module not found | Run `npm install` again |
| CORS error | Check FRONTEND_URL in backend .env |
| API not responding | Verify backend is running on port 5000 |
| Frontend won't start | Check node_modules, run `npm install` |
| Docker won't start | Check Docker Desktop is running |
| Git merge conflict | Resolve conflicts in code editor |
| Build fails | Clear cache: `rm -rf node_modules && npm install` |
| Database full | Check disk space or archive old data |

---

## Emergency Procedures

### If Production Goes Down
1. Check server status
2. View logs: `docker-compose logs` or `pm2 logs`
3. Restart service: `pm2 restart all` or `docker-compose restart`
4. Check database connection
5. Verify API keys are valid
6. Notify users of status
7. Monitor recovery

### Database Issues
1. Check database connectivity
2. Verify backups exist
3. Check disk space
4. Run database repair (if applicable)
5. Restore from backup if needed

### Security Breach
1. Revoke compromised tokens
2. Reset user passwords
3. Audit access logs
4. Update security policies
5. Notify affected users
6. Document incident

---

## Sign-Off

- [ ] Project Manager: _________________ Date: _____
- [ ] Lead Developer: _________________ Date: _____
- [ ] QA Lead: ______________________ Date: _____
- [ ] DevOps Engineer: _______________ Date: _____

---

**Checklist Version**: 1.0.0  
**Last Updated**: November 2024  
**Next Review**: December 2024
