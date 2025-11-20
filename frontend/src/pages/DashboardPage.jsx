import { useState, useEffect } from 'react';
import axios from 'axios';
import authStore from '../store/authStore';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token, user } = authStore();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/users/dashboard-stats`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setStats(response.data.stats);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchStats();
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background via-white to-medical-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse flex justify-center mb-4">
            <div className="h-12 w-12 bg-medical-primary rounded-full"></div>
          </div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 max-w-md">
          <p className="text-red-700 font-semibold">Error Loading Dashboard</p>
          <p className="text-red-600 mt-2">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-background via-white to-medical-background py-12 px-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-4xl font-bold text-medical-textPrimary mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">Here's your learning progress and activity</p>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Enrolled Courses */}
        <div className="glass rounded-3xl p-6 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-600 font-medium">Enrolled Courses</h3>
            <span className="text-2xl">📚</span>
          </div>
          <p className="text-3xl font-bold text-medical-primary">
            {stats?.totalEnrolledCourses || 0}
          </p>
          <p className="text-sm text-gray-500 mt-2">Active enrollments</p>
        </div>

        {/* Certificates */}
        <div className="glass rounded-3xl p-6 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-600 font-medium">Certificates</h3>
            <span className="text-2xl">🏆</span>
          </div>
          <p className="text-3xl font-bold text-medical-secondary">
            {stats?.totalCertificates || 0}
          </p>
          <p className="text-sm text-gray-500 mt-2">Earned certificates</p>
        </div>

        {/* Quizzes Taken */}
        <div className="glass rounded-3xl p-6 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-600 font-medium">Quizzes Taken</h3>
            <span className="text-2xl">✅</span>
          </div>
          <p className="text-3xl font-bold text-green-600">
            {stats?.totalQuizzesTaken || 0}
          </p>
          <p className="text-sm text-gray-500 mt-2">Assessments completed</p>
        </div>

        {/* Average Score */}
        <div className="glass rounded-3xl p-6 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-600 font-medium">Avg Score</h3>
            <span className="text-2xl">⭐</span>
          </div>
          <p className="text-3xl font-bold text-yellow-600">
            {stats?.averageQuizScore || 0}%
          </p>
          <p className="text-sm text-gray-500 mt-2">Quiz performance</p>
        </div>
      </div>

      {/* Learning Hours & Account Info */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Learning Activity */}
        <div className="glass rounded-3xl p-6">
          <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Learning Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div>
                <p className="font-semibold text-gray-700">Total Learning Hours</p>
                <p className="text-sm text-gray-500">Time spent on courses</p>
              </div>
              <p className="text-2xl font-bold text-medical-primary">
                {stats?.totalLearningHours || 0}h
              </p>
            </div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div>
                <p className="font-semibold text-gray-700">Account Created</p>
                <p className="text-sm text-gray-500">Join date</p>
              </div>
              <p className="text-sm font-medium text-gray-600">
                {new Date(stats?.accountCreatedAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-700">Last Active</p>
                <p className="text-sm text-gray-500">Last login</p>
              </div>
              <p className="text-sm font-medium text-gray-600">
                {stats?.lastLoginAt 
                  ? new Date(stats?.lastLoginAt).toLocaleDateString() 
                  : 'Today'}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-3xl p-6">
          <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <a 
              href="/courses" 
              className="block w-full gradient-medical text-white font-semibold py-3 px-4 rounded-2xl text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Explore Courses
            </a>
            <a 
              href="/ai-chatbot" 
              className="block w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold py-3 px-4 rounded-2xl text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Ask AI Assistant
            </a>
            <a 
              href="/profile" 
              className="block w-full border-2 border-medical-primary text-medical-primary font-semibold py-3 px-4 rounded-2xl text-center hover:bg-medical-background transition-all duration-300"
            >
              View Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
