import { useState, useEffect } from 'react';
import axios from 'axios';
import authStore from '../store/authStore';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [progress, setProgress] = useState([]);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const { token, user } = authStore();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [profileRes, certsRes, progressRes] = await Promise.all([
          axios.get(
            `${import.meta.env.VITE_API_URL}/api/users/profile`,
            { headers: { Authorization: `Bearer ${token}` } }
          ),
          axios.get(
            `${import.meta.env.VITE_API_URL}/api/users/certificates`,
            { headers: { Authorization: `Bearer ${token}` } }
          ),
          axios.get(
            `${import.meta.env.VITE_API_URL}/api/users/progress`,
            { headers: { Authorization: `Bearer ${token}` } }
          )
        ]);

        setProfile(profileRes.data.user);
        setCertificates(certsRes.data.certificates || []);
        setProgress(progressRes.data.progress || []);
        setFormData(profileRes.data.user);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchUserData();
  }, [token]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/users/profile`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfile(response.data.user);
      setEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update profile');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse h-12 w-12 bg-medical-primary rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-background via-white to-medical-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="glass rounded-3xl p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-6">
              <img
                src={profile?.avatar || '/default-avatar.png'}
                alt={profile?.name}
                className="w-24 h-24 rounded-2xl"
              />
              <div>
                <h1 className="text-3xl font-bold text-medical-textPrimary mb-2">{profile?.name}</h1>
                <p className="text-gray-600 mb-2">{profile?.email}</p>
                <span className="inline-block bg-medical-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {profile?.role === 'student' ? '👨‍🎓 Student' : profile?.role === 'doctor' ? '👨‍⚕️ Doctor' : '👨‍🏫 Instructor'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className="text-medical-primary hover:bg-medical-background px-4 py-2 rounded-xl transition-all duration-300"
            >
              {editing ? '✕ Cancel' : '✎ Edit'}
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Name"
                className="w-full glass rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary"
              />
              <textarea
                value={formData.bio || ''}
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                placeholder="Bio"
                rows="3"
                className="w-full glass rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary"
              />
              <input
                type="tel"
                value={formData.phone || ''}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="Phone"
                className="w-full glass rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary"
              />
              <input
                type="text"
                value={formData.location || ''}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                placeholder="Location"
                className="w-full glass rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary"
              />
              <button
                type="submit"
                className="w-full gradient-medical text-white font-bold py-3 rounded-2xl hover:shadow-lg transition-all duration-300"
              >
                Save Changes
              </button>
            </form>
          ) : (
            <>
              {profile?.bio && (
                <p className="text-gray-700 mb-4">{profile.bio}</p>
              )}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-medical-primary">{progress.length}</p>
                  <p className="text-sm text-gray-600">Courses</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-medical-secondary">{certificates.length}</p>
                  <p className="text-sm text-gray-600">Certificates</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">
                    {progress.reduce((sum, p) => sum + p.progressPercent, 0) / (progress.length || 1) | 0}%
                  </p>
                  <p className="text-sm text-gray-600">Avg Progress</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-600">
                    {new Date(profile?.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">Joined</p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Progress */}
        <div className="glass rounded-3xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Learning Progress</h2>
          <div className="space-y-4">
            {progress.length === 0 ? (
              <p className="text-gray-600">No courses enrolled yet</p>
            ) : (
              progress.map(p => (
                <div key={p.courseId}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-700">{p.courseName}</h3>
                    <span className="text-sm font-bold text-medical-primary">{p.progressPercent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-medical-primary to-medical-secondary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${p.progressPercent}%` }}
                    ></div>
                  </div>
                  {p.certificateEarned && (
                    <p className="text-sm text-green-600 mt-1">✓ Certificate earned</p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Certificates */}
        <div className="glass rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Certificates</h2>
          {certificates.length === 0 ? (
            <p className="text-gray-600">No certificates yet. Complete courses to earn certificates!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map(cert => (
                <div key={cert._id} className="border-2 border-medical-primary rounded-2xl p-6">
                  <div className="text-4xl mb-4">🏆</div>
                  <h3 className="font-bold text-medical-textPrimary mb-2">{cert.courseName}</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Issued on {new Date(cert.issueDate).toLocaleDateString()}
                  </p>
                  <button className="text-medical-primary hover:underline font-semibold text-sm">
                    Download Certificate →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
