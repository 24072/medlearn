# MedLearn API Documentation

Complete REST API reference for MedLearn Platform.

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.medlearn.com/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <your-jwt-token>
```

---

## Authentication Endpoints

### Register User
```
POST /auth/signup
Content-Type: application/json

Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"  // student|doctor|tutor
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

### Login
```
POST /auth/login
Content-Type: application/json

Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... }
}
```

### Google Login
```
POST /auth/google-login
Content-Type: application/json

Body:
{
  "idToken": "google-token-here",
  "email": "john@example.com",
  "name": "John Doe",
  "picture": "https://..."
}

Response:
{
  "success": true,
  "token": "...",
  "user": { ... }
}
```

### Verify Token
```
GET /auth/verify
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "user": { ... }
}
```

---

## Course Endpoints

### Get All Courses
```
GET /courses?category=Anatomy&level=Beginner&search=anatomy&page=1&limit=10

Query Params:
  category: string (optional)
  level: string (optional)
  search: string (optional)
  page: number (default: 1)
  limit: number (default: 10)

Response:
{
  "success": true,
  "courses": [{ ... }],
  "totalPages": 5,
  "currentPage": 1,
  "total": 50
}
```

### Get Course by ID
```
GET /courses/:id

Response:
{
  "success": true,
  "course": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Human Anatomy",
    "description": "...",
    "instructor": { ... },
    "category": "Anatomy",
    "level": "Beginner",
    "price": {
      "amount": 999,
      "currency": "INR",
      "discountPercentage": 20
    },
    "duration": {
      "hours": 40,
      "lessons": 20
    },
    "rating": {
      "average": 4.8,
      "count": 245
    },
    "enrollments": 2500,
    "includes3D": true,
    "hasCertificate": true,
    "lessons": [ ... ],
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

### Enroll in Course
```
POST /courses/:id/enroll
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Enrollment successful",
  "course": { ... }
}
```

### Create Course (Instructor)
```
POST /courses
Headers:
  Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "title": "New Course",
  "description": "Course description",
  "category": "Anatomy",
  "level": "Beginner",
  "learningOutcomes": [
    "Learn outcome 1",
    "Learn outcome 2"
  ]
}

Response:
{
  "success": true,
  "message": "Course created successfully",
  "course": { ... }
}
```

### Update Course
```
PUT /courses/:id
Headers:
  Authorization: Bearer <token>
Content-Type: application/json

Body: (any fields to update)
{
  "title": "Updated Title",
  "price": { "amount": 1499 }
}

Response:
{
  "success": true,
  "message": "Course updated successfully",
  "course": { ... }
}
```

### Delete Course
```
DELETE /courses/:id
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Course deleted successfully"
}
```

---

## Lesson Endpoints

### Get Lesson
```
GET /lessons/:id
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "lesson": { ... }
}
```

### Create Lesson
```
POST /lessons
Headers:
  Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "title": "Lesson Title",
  "courseId": "507f1f77bcf86cd799439011",
  "description": "...",
  "videoUrl": "https://...",
  "duration": 45,
  "order": 1,
  "content": "<h1>Content</h1>",
  "resources": ["https://..."]
}

Response:
{
  "success": true,
  "lesson": { ... }
}
```

---

## Quiz Endpoints

### Get Quiz
```
GET /quiz/:id
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "quiz": { ... }
}
```

### Submit Quiz
```
POST /quiz/submit
Headers:
  Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "quizId": "507f1f77bcf86cd799439011",
  "answers": {
    "question1": "option-a",
    "question2": "true"
  }
}

Response:
{
  "success": true,
  "score": 85,
  "totalPoints": 100,
  "passed": true
}
```

### Get Leaderboard
```
GET /quiz/leaderboard
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "leaderboard": [
    {
      "rank": 1,
      "userId": "...",
      "userName": "John Doe",
      "score": 95,
      "completedQuizzes": 12
    }
  ]
}
```

---

## AI Endpoints

### Ask Medical Question
```
POST /ai/ask
Headers:
  Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "question": "What are the symptoms of diabetes?",
  "courseId": "507f1f77bcf86cd799439011" (optional)
}

Response:
{
  "success": true,
  "answer": "Diabetes symptoms include...",
  "sources": ["source1", "source2"],
  "followUpQuestions": ["question1", "question2"]
}
```

### Get Chat History
```
GET /ai/chat-history
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "messages": [
    {
      "id": "507f1f77bcf86cd799439011",
      "question": "...",
      "answer": "...",
      "timestamp": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

## Payment Endpoints

### Create Payment
```
POST /payments/create-payment
Headers:
  Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "courseId": "507f1f77bcf86cd799439011",
  "amount": 999,
  "method": "stripe", // stripe|razorpay|wallet
  "currency": "INR"
}

Response:
{
  "success": true,
  "paymentId": "pay_...",
  "clientSecret": "...",
  "amount": 999,
  "currency": "INR"
}
```

### Payment Webhook (Stripe)
```
POST /payments/webhook

Body: (Stripe webhook payload)

Response:
{
  "success": true,
  "message": "Webhook processed"
}
```

### Payment History
```
GET /payments/history
Headers:
  Authorization: Bearer <token>

Query Params:
  page: number
  limit: number

Response:
{
  "success": true,
  "transactions": [
    {
      "id": "507f1f77bcf86cd799439011",
      "amount": 999,
      "method": "stripe",
      "status": "completed",
      "transactionId": "...",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

## User Endpoints

### Get Profile
```
GET /users/profile
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "profileImage": "https://...",
    "bio": "...",
    "enrolledCourses": [...],
    "completedCourses": [...],
    "badges": [...],
    "points": 1500,
    "subscription": {
      "plan": "premium",
      "expiryDate": "2024-12-31",
      "isActive": true
    }
  }
}
```

### Update Profile
```
PUT /users/profile
Headers:
  Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "name": "John Doe Updated",
  "bio": "Medical student",
  "phone": "9876543210"
}

Response:
{
  "success": true,
  "message": "Profile updated successfully",
  "user": { ... }
}
```

### Get Certificates
```
GET /users/certificates
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "certificates": [
    {
      "id": "507f1f77bcf86cd799439011",
      "courseId": "507f1f77bcf86cd799439011",
      "courseName": "Human Anatomy",
      "certificateNumber": "CERT-2024-001",
      "issueDate": "2024-01-01",
      "score": 92,
      "verificationUrl": "https://..."
    }
  ]
}
```

---

## Admin Endpoints

### Dashboard Stats
```
GET /admin/dashboard
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "stats": {
    "totalUsers": 1500,
    "totalCourses": 45,
    "totalRevenue": 250000,
    "activeSubscriptions": 320,
    "monthlyRevenue": 25000,
    "newUsersThisMonth": 150
  }
}
```

### Get All Users
```
GET /admin/users?page=1&limit=20&role=student
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "users": [ ... ],
  "total": 1500,
  "pages": 75
}
```

### Get All Courses
```
GET /admin/courses?page=1&limit=20&isPublished=true
Headers:
  Authorization: Bearer <token>

Response:
{
  "success": true,
  "courses": [ ... ],
  "total": 45
}
```

---

## Error Handling

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Server Error

---

## Rate Limiting

All API endpoints have rate limiting:
- **Window**: 15 minutes
- **Max Requests**: 100 per IP
- **Headers**: 
  - `X-RateLimit-Limit: 100`
  - `X-RateLimit-Remaining: 95`
  - `X-RateLimit-Reset: 1640995200`

---

**API Version**: 1.0.0  
**Last Updated**: November 2024
