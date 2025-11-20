# System Architecture & Database Schema

Complete technical architecture documentation for MedLearn Platform.

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐  │
│  │  Web Browser     │  │  Mobile App      │  │  Admin Panel │  │
│  │  (React 18)      │  │  (React Native)  │  │  (Dashboard) │  │
│  └────────┬─────────┘  └────────┬─────────┘  └──────┬───────┘  │
│           │                     │                    │           │
│           └─────────────────────┼────────────────────┘           │
│                                 │                                 │
│                      HTTPS/WSS  │                                │
└─────────────────────────────────┼─────────────────────────────────┘
                                  │
                    ┌─────────────┴──────────────┐
                    │                            │
              ┌─────▼─────┐          ┌──────────▼──────┐
              │  NGINX     │          │ CloudFront CDN  │
              │  Reverse   │          │ (Static Assets) │
              │  Proxy     │          │                 │
              └─────┬─────┘          └────────┬────────┘
                    │                         │
┌───────────────────┼─────────────────────────┼───────────────────┐
│                   │      SERVER LAYER        │                   │
├───────────────────┼─────────────────────────┼───────────────────┤
│                   │                         │                   │
│            ┌──────▼──────────┐              │                   │
│            │  API Gateway    │◄─────────────┘                   │
│            │  (Express.js)   │                                  │
│            └────────┬────────┘                                  │
│                     │                                           │
│         ┌───────────┴──────────────┐                           │
│         │                          │                           │
│    ┌────▼─────┐  ┌─────────────┐  │                          │
│    │ Routes   │  │  Middleware │  │                          │
│    ├──────────┤  ├─────────────┤  │                          │
│    │ /auth    │  │ JWT Auth    │  │                          │
│    │ /courses │  │ CORS        │  │                          │
│    │ /quiz    │  │ Rate Limit  │  │                          │
│    │ /payments│  │ Validation  │  │                          │
│    │ /ai      │  │ Error       │  │                          │
│    │ /admin   │  │ Logging     │  │                          │
│    └──────────┘  └─────────────┘  │                          │
│                                    │                           │
│            ┌───────────────────────┘                           │
│            │                                                   │
│         ┌──▼───────────────────────┐                          │
│         │   Controllers Layer       │                          │
│         ├──────────────────────────┤                          │
│         │ Auth Controller          │                          │
│         │ Course Controller        │                          │
│         │ Quiz Controller          │                          │
│         │ Payment Controller       │                          │
│         │ User Controller          │                          │
│         │ Admin Controller         │                          │
│         └──┬───────────────────────┘                          │
│            │                                                   │
│         ┌──▼─────────────────────┐                            │
│         │   Business Logic       │                            │
│         ├──────────────────────┤                             │
│         │ Price Calculation    │                             │
│         │ Certificate Gen      │                             │
│         │ Quiz Scoring         │                             │
│         │ Payment Processing   │                             │
│         │ AI Integration       │                             │
│         └──┬──────────────────┘                              │
└────────────┼──────────────────────────────────────────────────┘
             │
             ├─────────────┬────────────┬──────────┬─────────────┐
             │             │            │          │             │
        ┌────▼────┐   ┌─────▼──┐   ┌────▼───┐  ┌──▼───┐   ┌────▼──┐
        │ MongoDB  │   │ Redis  │   │ AWS S3 │  │Auth  │   │  AI   │
        │ Database │   │ Cache  │   │ Files  │  │0 API │   │ APIs  │
        └──────────┘   └────────┘   └────────┘  └──────┘   └───────┘
        
        ┌────────────────────────────────────────────────────────────┐
        │ EXTERNAL SERVICES                                          │
        ├────────────────────────────────────────────────────────────┤
        │ • Stripe/Razorpay (Payments)                              │
        │ • OpenAI/Gemini (AI Chat)                                 │
        │ • Firebase (Push Notifications)                           │
        │ • SendGrid (Email)                                        │
        │ • Twilio (SMS)                                            │
        └────────────────────────────────────────────────────────────┘
```

---

## Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  name: String,
  email: String,             // Unique
  password: String,          // Hashed
  phone: String,
  profileImage: String,
  bio: String,
  role: String,              // student|doctor|tutor|admin
  qualifications: [String],
  specialization: String,
  
  enrolledCourses: [ObjectId],      // refs to Course
  completedCourses: [ObjectId],
  badges: [String],
  points: Number,
  
  wallet: {
    balance: Number,
    transactions: [ObjectId]        // refs to Payment
  },
  
  subscription: {
    plan: String,              // free|premium|premium_plus
    expiryDate: Date,
    isActive: Boolean
  },
  
  preferences: {
    notifications: {
      email: Boolean,
      push: Boolean,
      sms: Boolean
    },
    theme: String,             // light|dark
    language: String
  },
  
  isEmailVerified: Boolean,
  isPhoneVerified: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Courses Collection

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  instructor: ObjectId,              // ref to User
  category: String,                  // Anatomy|Physiology|etc
  level: String,                     // Beginner|Intermediate|Advanced
  thumbnail: String,
  coverImage: String,
  
  price: {
    amount: Number,
    currency: String,
    discountPercentage: Number
  },
  
  duration: {
    hours: Number,
    lessons: Number
  },
  
  lessons: [ObjectId],               // refs to Lesson
  
  rating: {
    average: Number,                 // 0-5
    count: Number
  },
  
  reviews: [{
    userId: ObjectId,
    rating: Number,
    comment: String,
    createdAt: Date
  }],
  
  enrollments: Number,
  enrolledStudents: [ObjectId],      // refs to User
  
  learningOutcomes: [String],
  prerequisites: [String],
  tags: [String],
  
  resources: {
    materials: [{
      title: String,
      type: String,
      url: String
    }],
    references: [String]
  },
  
  includes3D: Boolean,
  hasQuiz: Boolean,
  hasCertificate: Boolean,
  isPublished: Boolean,
  isActive: Boolean,
  
  createdAt: Date,
  updatedAt: Date
}
```

### Lessons Collection

```javascript
{
  _id: ObjectId,
  title: String,
  courseId: ObjectId,                // ref to Course
  description: String,
  videoUrl: String,
  duration: Number,                 // minutes
  order: Number,
  content: String,                  // HTML content
  resources: [String],              // URLs
  model3D: String,                  // 3D model URL
  transcript: String,
  isPublished: Boolean,
  views: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Quizzes Collection

```javascript
{
  _id: ObjectId,
  title: String,
  courseId: ObjectId,
  lessonId: ObjectId,
  
  questions: [{
    text: String,
    type: String,              // multiple-choice|true-false
    options: [String],
    correctAnswer: String,
    explanation: String,
    points: Number
  }],
  
  passingScore: Number,        // percentage
  timeLimit: Number,           // minutes
  totalPoints: Number,
  isPublished: Boolean,
  createdAt: Date
}
```

### QuizResults Collection

```javascript
{
  _id: ObjectId,
  quizId: ObjectId,
  userId: ObjectId,
  courseId: ObjectId,
  
  answers: {
    question_id: {
      selected: String,
      isCorrect: Boolean,
      pointsEarned: Number
    }
  },
  
  totalScore: Number,
  passingScore: Number,
  isPassed: Boolean,
  timeTaken: Number,           // seconds
  attemptNumber: Number,
  
  completedAt: Date,
  createdAt: Date
}
```

### Certificates Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,             // ref to User
  courseId: ObjectId,           // ref to Course
  certificateNumber: String,    // Unique
  issueDate: Date,
  expiryDate: Date,
  score: Number,
  skills: [String],
  issuedBy: String,
  verificationUrl: String,
  isActive: Boolean
}
```

### Payments Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,             // ref to User
  courseId: ObjectId,           // ref to Course (if course purchase)
  subscriptionPlan: String,     // if subscription
  
  amount: Number,
  currency: String,
  method: String,               // stripe|razorpay|wallet
  transactionId: String,        // Unique
  status: String,               // pending|completed|failed|refunded
  
  paymentDetails: {
    cardLast4: String,
    paymentMethod: String,
    receipt: String
  },
  
  refund: {
    amount: Number,
    date: Date,
    reason: String
  },
  
  createdAt: Date,
  updatedAt: Date
}
```

### Assignments Collection

```javascript
{
  _id: ObjectId,
  courseId: ObjectId,
  lessonId: ObjectId,
  userId: ObjectId,
  
  title: String,
  description: String,
  dueDate: Date,
  
  submittedFile: String,        // S3 URL
  submittedAt: Date,
  
  grade: Number,                // 0-100
  feedback: String,
  gradedBy: ObjectId,           // ref to User (Instructor)
  gradedAt: Date,
  
  status: String                // pending|submitted|graded
}
```

### ChatHistory Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  courseId: ObjectId,           // optional
  
  conversation: [{
    role: String,               // user|assistant
    content: String,
    timestamp: Date,
    tokens: Number
  }],
  
  totalTokens: Number,
  model: String,               // gpt-4|gemini-pro|etc
  createdAt: Date,
  updatedAt: Date
}
```

### Notifications Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  type: String,                // enrollment|grade|course|payment
  title: String,
  message: String,
  icon: String,
  
  relatedId: ObjectId,         // Course/Quiz/Payment ID
  relatedType: String,
  
  isRead: Boolean,
  readAt: Date,
  
  channels: {
    email: Boolean,
    push: Boolean,
    sms: Boolean
  },
  
  sentAt: Date,
  createdAt: Date
}
```

---

## API Flow Diagrams

### Course Enrollment Flow

```
User (Client)
    │
    ├─ GET /courses
    │  │
    │  └─► Courses Controller
    │      │
    │      ├─► Course Model
    │      │   │
    │      │   └─► MongoDB: Query published courses
    │      │
    │      └─► Return courses list
    │
    └─ POST /courses/:id/enroll
       │
       └─► Auth Middleware (verify JWT)
           │
           └─► Course Controller
               │
               ├─► User Model
               │   └─► Add course to enrolledCourses
               │
               ├─► Course Model
               │   └─► Add student to enrolledStudents
               │       Increment enrollments counter
               │
               └─► Return success + course details
```

### Payment Processing Flow

```
User selects course/subscription
    │
    └─ POST /payments/create-payment
       │
       ├─► Stripe/Razorpay API
       │   │
       │   └─► Create payment intent
       │       Return clientSecret/orderId
       │
       └─ Client-side: Handle payment
          │
          ├─ Stripe.js / Razorpay SDK
          │  │
          │  └─► User enters card details
          │
          └─ Webhook: POST /payments/webhook
             │
             ├─► Verify webhook signature
             │
             ├─► Payment Model
             │   └─► Update status: completed
             │
             ├─► User Model
             │   └─► Add course to enrolledCourses
             │       Update subscription status
             │
             └─► Send confirmation email
```

### AI Chatbot Flow

```
User question: "What is diabetes?"
    │
    └─ POST /ai/ask
       │
       ├─► Auth Middleware
       │
       ├─► OpenAI / Gemini API
       │   │
       │   ├─ System prompt: "You are a medical expert"
       │   ├─ Course context (if courseId provided)
       │   │
       │   └─ Generate response
       │
       ├─► ChatHistory Model
       │   └─► Save conversation
       │
       └─► Return answer + follow-up questions
           └─► Store in user's chat history
```

---

## Data Relationships

```
User (1) ──────── (Many) Courses (enrolled)
User (1) ──────── (Many) Courses (created/instructor)
User (1) ──────── (Many) Payments
User (1) ──────── (Many) Certificates
User (1) ──────── (Many) QuizResults
User (1) ──────── (Many) ChatHistory

Course (1) ─────── (Many) Lessons
Course (1) ─────── (Many) Quizzes
Course (1) ─────── (Many) Users (enrolled students)
Course (1) ─────── (Many) Certificates
Course (1) ─────── (Many) Payments

Lesson (1) ─────── (Many) Quizzes
Lesson (1) ─────── (Many) Assignments

Quiz (1) ───────── (Many) QuizResults
Quiz (1) ───────── (Many) Questions

Assignment (1) ─── (Many) Submissions
```

---

## Scalability Considerations

### Database Indexing

```javascript
// Essential indexes for performance
db.users.createIndex({ email: 1 });
db.users.createIndex({ role: 1 });
db.courses.createIndex({ category: 1, isPublished: 1 });
db.courses.createIndex({ instructor: 1 });
db.lessons.createIndex({ courseId: 1, order: 1 });
db.quizresults.createIndex({ userId: 1, quizId: 1 });
db.payments.createIndex({ userId: 1, status: 1 });
db.payments.createIndex({ transactionId: 1 });
```

### Caching Strategy (Redis)

```
cache_key: course:{courseId}
TTL: 1 hour

cache_key: user:{userId}:profile
TTL: 30 minutes

cache_key: leaderboard:{courseId}
TTL: 5 minutes

cache_key: course:list:{category}:{page}
TTL: 1 hour
```

### Optimization Techniques

1. **Pagination** - Limit results to 20-50 records per page
2. **Lazy Loading** - Load lessons/resources on demand
3. **Image Optimization** - Compress, resize, use WebP format
4. **CDN** - CloudFront for static assets
5. **Database Queries** - Use aggregation for complex queries
6. **API Response** - Return only needed fields
7. **Batch Operations** - Batch quiz results updates

---

**Architecture Version**: 1.0.0  
**Last Updated**: November 2024
