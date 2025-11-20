# 🏥 MedLearn - Premium Medical Learning & Healthcare Platform

A modern, full-stack medical education platform with AI assistance, 3D models, live classes, and comprehensive course management.

## 🎯 Features

### 📚 Core Learning Features
- **Interactive Courses** - Anatomy, Physiology, Pharmacology, Surgery, Pathology
- **3D Medical Models** - Interactive 3D visualization of organs and anatomy
- **AI Medical Assistant** - Real-time medical Q&A powered by OpenAI/Gemini
- **Live Classes** - Real-time video classes with instructors
- **Quiz & Assessments** - Multiple choice, true/false, practical assessments
- **Certificates** - Digital certificates for course completion
- **Leaderboard** - Gamified learning with points and badges

### 👥 User Management
- **Role-based Access** - Student, Doctor, Tutor, Admin
- **User Profiles** - Detailed profile with qualifications and specializations
- **Progress Tracking** - Track course completion and performance
- **Wallet System** - In-app wallet for payments and refunds
- **Subscription Plans** - Free, Premium, Premium+ tiers

### 🎓 Instructor Features
- **Create Courses** - Full course creation with lessons and materials
- **Upload Resources** - PDFs, videos, 3D models, assignments
- **Manage Students** - Track enrollment and student progress
- **Live Teaching** - Real-time video classes with WebRTC
- **Assignment Grading** - Review and grade student submissions

### 💳 Payments & Subscriptions
- **Stripe Integration** - Secure credit card payments
- **Razorpay Integration** - Local payment gateway (India)
- **Subscription Management** - Recurring payments
- **Payment History** - Transaction records and invoices
- **Refund Processing** - Automated refund handling

### 🤖 AI Features
- **Medical Q&A** - Ask medical questions, get instant answers
- **Diagnosis Learning** - Learn about symptoms and diseases
- **Study Recommendations** - Personalized learning paths
- **Chat History** - Save and review past conversations

### 📊 Admin Dashboard
- **User Analytics** - Total users, active subscriptions, revenue
- **Course Management** - Create, edit, delete courses
- **Payment Tracking** - Monitor all transactions
- **Instructor Management** - Approve and manage instructors
- **System Health** - Server status and database metrics

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 18 with Vite
- Tailwind CSS for styling
- Framer Motion for animations
- Three.js for 3D models
- Socket.io for real-time chat
- Zustand for state management

**Backend:**
- Node.js with Express.js
- MongoDB for data persistence
- JWT for authentication
- WebSockets for real-time features
- Redis for caching

**AI & APIs:**
- OpenAI API for text generation
- Google Gemini for medical queries
- Stripe API for payments
- AWS S3 for file storage
- Firebase for push notifications

**DevOps:**
- Docker & Docker Compose
- GitHub Actions for CI/CD
- AWS EC2/ECS for deployment
- Nginx for reverse proxy

### Project Structure

```
medical/
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/           # Page components
│   │   ├── store/           # Zustand stores
│   │   ├── utils/           # Utility functions
│   │   ├── hooks/           # Custom hooks
│   │   ├── context/         # React context
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Business logic
│   │   ├── models/          # MongoDB schemas
│   │   ├── middleware/      # Custom middleware
│   │   ├── config/          # Configuration
│   │   ├── utils/           # Helper functions
│   │   └── server.js        # Entry point
│   ├── .env                 # Environment variables
│   └── package.json
│
├── mobile/                  # React Native (Expo)
├── docs/                    # Documentation
├── docker/                  # Docker configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB
- Docker (optional)

### Installation

#### Option 1: Local Development

```bash
# Backend setup
cd backend
npm install
npm run dev

# Frontend setup (in another terminal)
cd frontend
npm install
npm run dev
```

Access the app at `http://localhost:3000`

#### Option 2: Docker

```bash
cd docker
docker-compose up
```

This will start:
- Frontend on `http://localhost:3000`
- Backend on `http://localhost:5000`
- MongoDB on port 27017
- Redis on port 6379

### Environment Setup

**Backend .env:**
```
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/medical-platform
JWT_SECRET=your_secret_key_here
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
OPENAI_API_KEY=sk_...
```

**Frontend .env:**
```
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_KEY=pk_test_...
```

## 📚 Database Schema

### Collections

- **Users** - Student, Doctor, Tutor profiles
- **Courses** - Course information and metadata
- **Lessons** - Individual lesson content
- **Quizzes** - Assessment questions and answers
- **Certificates** - Digital certificates issued
- **Payments** - Transaction records
- **Assignments** - Student submissions
- **ChatHistory** - AI conversation logs
- **Notifications** - User notifications
- **Admins** - Administrator accounts

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google-login` - Google authentication
- `GET /api/auth/verify` - Verify JWT token

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses/:id/enroll` - Enroll in course
- `POST /api/courses` - Create course (instructor)

### Lessons
- `GET /api/lessons/:id` - Get lesson content
- `POST /api/lessons` - Create lesson

### Quiz
- `GET /api/quiz/:id` - Get quiz questions
- `POST /api/quiz/submit` - Submit quiz answers
- `GET /api/quiz/leaderboard` - Get leaderboard

### AI
- `POST /api/ai/ask` - Ask medical question
- `GET /api/ai/chat-history` - Get chat history

### Payments
- `POST /api/payments/create-payment` - Initiate payment
- `GET /api/payments/history` - Payment history
- `POST /api/payments/webhook` - Payment webhook

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/certificates` - Get certificates

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - All users
- `GET /api/admin/courses` - All courses

## 🎨 UI/UX Design

### Color Palette
- **Primary Blue**: #0075A9
- **Secondary Cyan**: #00C4CC
- **Background**: #E8F9FF
- **Surface**: #F9FAFC
- **Text**: #1C1C1C

### Typography
- **Headings**: Poppins (Bold)
- **Subheadings**: Poppins (Semibold)
- **Body**: Inter / SF Pro
- **Numbers**: Montserrat

### Design Features
- Glassmorphism effects
- 25-30px border radius
- Soft shadows and glows
- Smooth micro-interactions
- Animated 3D medical icons

## 🛠️ Development

### Available Scripts

**Backend:**
```bash
npm run dev      # Development mode
npm start        # Production mode
npm test         # Run tests
npm run seed     # Seed database
```

**Frontend:**
```bash
npm run dev      # Development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📦 Deployment

### AWS Deployment

1. **EC2 Setup**
   ```bash
   # SSH into EC2
   ssh -i key.pem ec2-user@instance-ip
   
   # Install Node.js
   curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
   sudo yum install -y nodejs
   
   # Clone repository
   git clone your-repo-url
   cd medical
   ```

2. **Backend Deployment**
   ```bash
   cd backend
   npm install
   npm start
   ```

3. **Frontend Deployment**
   ```bash
   cd frontend
   npm install
   npm run build
   # Serve with nginx or use Vercel
   ```

### Docker Deployment

```bash
# Build images
docker build -f docker/Dockerfile.backend -t medical-backend .
docker build -f docker/Dockerfile.frontend -t medical-frontend .

# Run containers
docker run -d -p 5000:5000 medical-backend
docker run -d -p 3000:3000 medical-frontend
```

### Environment Variables

Create `.env` files in both frontend and backend directories with required credentials:
- Database connection strings
- API keys (Stripe, OpenAI, AWS, etc.)
- JWT secrets
- Service URLs

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 📞 Support

For support, email: support@medlearn.com

---

**Version:** 1.0.0  
**Last Updated:** November 2024
