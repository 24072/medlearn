import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import { SignupPage, DashboardPage, CoursesPage, CourseDetailPage, LessonPage, QuizPage, AIChatbotPage, ProfilePage, AdminDashboard, NotFoundPage } from './pages/stubs'

// Utils
import { authStore } from './store/authStore'

function App() {
  const { token, setToken, user, setUser } = authStore()

  useEffect(() => {
    // Check if user is logged in
    const savedToken = localStorage.getItem('token')
    if (savedToken) {
      setToken(savedToken)
      // Verify token
      verifyToken()
    }
  }, [])

  const verifyToken = async () => {
    try {
      const response = await fetch('/api/auth/verify', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      if (data.success) {
        setUser(data.user)
      }
    } catch (error) {
      console.error('Token verification failed:', error)
    }
  }

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <LoginPage />} />
        <Route path="/signup" element={token ? <Navigate to="/dashboard" /> : <SignupPage />} />

        {/* Protected Routes */}
        {token ? (
          <>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/course/:id" element={<CourseDetailPage />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="/quiz/:id" element={<QuizPage />} />
            <Route path="/ai-chatbot" element={<AIChatbotPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            {user?.role === 'admin' && (
              <Route path="/admin" element={<AdminDashboard />} />
            )}
          </>
        ) : (
          <Route path="/dashboard" element={<Navigate to="/login" />} />
        )}

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  )
}

export default App
