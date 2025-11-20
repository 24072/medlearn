import { useState, useEffect } from 'react';
import axios from 'axios';
import authStore from '../store/authStore';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const { token, user } = authStore();

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [statsRes, usersRes, coursesRes] = await Promise.all([
          axios.get(
            `${import.meta.env.VITE_API_URL}/api/admin/dashboard`,
            { headers: { Authorization: `Bearer ${token}` } }
          ),
          axios.get(
            `${import.meta.env.VITE_API_URL}/api/admin/users?limit=10`,
            { headers: { Authorization: `Bearer ${token}` } }
          ),
          axios.get(
            `${import.meta.env.VITE_API_URL}/api/admin/courses?limit=10`,
            { headers: { Authorization: `Bearer ${token}` } }
          )
        ]);

        setStats(statsRes.data.stats);
        setUsers(usersRes.data.users || []);
        setCourses(coursesRes.data.courses || []);
      } catch (error) {
        console.error('Failed to fetch admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token && user?.role === 'admin') fetchAdminData();
  }, [token, user]);

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg font-semibold">⛔ Admin Access Only</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse h-12 w-12 bg-medical-primary rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-background to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-medical-textPrimary mb-8">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {['dashboard', 'users', 'courses', 'analytics'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-semibold transition-all duration-300 capitalize ${
                activeTab === tab
                  ? 'text-medical-primary border-b-2 border-medical-primary'
                  : 'text-gray-600 hover:text-medical-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="glass rounded-3xl p-6">
                <h3 className="text-gray-600 font-semibold mb-2">Total Users</h3>
                <p className="text-4xl font-bold text-medical-primary">{stats?.totalUsers || 0}</p>
              </div>
              <div className="glass rounded-3xl p-6">
                <h3 className="text-gray-600 font-semibold mb-2">Total Courses</h3>
                <p className="text-4xl font-bold text-medical-secondary">{stats?.totalCourses || 0}</p>
              </div>
              <div className="glass rounded-3xl p-6">
                <h3 className="text-gray-600 font-semibold mb-2">Total Revenue</h3>
                <p className="text-4xl font-bold text-green-600">${stats?.totalRevenue || 0}</p>
              </div>
              <div className="glass rounded-3xl p-6">
                <h3 className="text-gray-600 font-semibold mb-2">Certificates</h3>
                <p className="text-4xl font-bold text-yellow-600">{stats?.totalCertificates || 0}</p>
              </div>
            </div>

            {/* Recent Users */}
            <div className="glass rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Recent Users</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 font-semibold text-gray-700">Name</th>
                      <th className="text-left py-3 font-semibold text-gray-700">Email</th>
                      <th className="text-left py-3 font-semibold text-gray-700">Role</th>
                      <th className="text-left py-3 font-semibold text-gray-700">Join Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats?.recentUsers?.map(u => (
                      <tr key={u._id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3">{u.name}</td>
                        <td className="py-3 text-gray-600">{u.email}</td>
                        <td className="py-3">
                          <span className="inline-block px-3 py-1 bg-medical-background text-medical-primary rounded-full text-sm font-semibold">
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 text-sm text-gray-600">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Courses */}
            <div className="glass rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Top Courses</h2>
              <div className="space-y-4">
                {stats?.topCourses?.map((course, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
                    <div>
                      <h4 className="font-semibold text-gray-700">{course.title}</h4>
                      <p className="text-sm text-gray-600">⭐ {course.rating}</p>
                    </div>
                    <p className="text-2xl font-bold text-medical-primary">{course.enrollments}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="glass rounded-3xl p-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 font-semibold text-gray-700">Name</th>
                    <th className="text-left py-3 font-semibold text-gray-700">Email</th>
                    <th className="text-left py-3 font-semibold text-gray-700">Role</th>
                    <th className="text-left py-3 font-semibold text-gray-700">Status</th>
                    <th className="text-left py-3 font-semibold text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3">{u.name}</td>
                      <td className="py-3 text-gray-600">{u.email}</td>
                      <td className="py-3">
                        <span className="inline-block px-3 py-1 bg-medical-background text-medical-primary rounded-full text-sm font-semibold">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                          u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3">
                        <button className="text-medical-primary hover:underline text-sm font-semibold">
                          View →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="glass rounded-3xl p-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 font-semibold text-gray-700">Title</th>
                    <th className="text-left py-3 font-semibold text-gray-700">Instructor</th>
                    <th className="text-left py-3 font-semibold text-gray-700">Enrollments</th>
                    <th className="text-left py-3 font-semibold text-gray-700">Rating</th>
                    <th className="text-left py-3 font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(c => (
                    <tr key={c._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3">{c.title}</td>
                      <td className="py-3 text-gray-600">{c.instructorId?.name}</td>
                      <td className="py-3">{c.enrollments}</td>
                      <td className="py-3">⭐ {c.rating || 4.5}</td>
                      <td className="py-3">
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Revenue Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stats?.monthlyRevenue?.slice(0, 6).map((month, idx) => (
                <div key={idx} className="border border-gray-200 rounded-2xl p-4">
                  <p className="text-gray-600 text-sm mb-2">
                    {month._id?.month}/{month._id?.year}
                  </p>
                  <p className="text-3xl font-bold text-medical-primary">${month.revenue}</p>
                  <p className="text-sm text-gray-600 mt-1">{month.count} transactions</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
