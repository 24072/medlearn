import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import authStore from '../store/authStore';

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const { token, user } = authStore();

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        const [courseRes, lessonsRes] = await Promise.all([
          axios.get(
            `${import.meta.env.VITE_API_URL}/api/courses/${courseId}`,
            { headers: { Authorization: `Bearer ${token}` } }
          ),
          axios.get(
            `${import.meta.env.VITE_API_URL}/api/lessons/course/${courseId}`,
            { headers: { Authorization: `Bearer ${token}` } }
          )
        ]);

        setCourse(courseRes.data.course);
        setLessons(lessonsRes.data.lessons || []);
        setIsEnrolled(courseRes.data.course.enrolledStudents?.includes(user?._id));
      } catch (error) {
        console.error('Failed to fetch course:', error);
      } finally {
        setLoading(false);
      }
    };

    if (courseId && token) fetchCourseDetails();
  }, [courseId, token, user]);

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/courses/enroll/${courseId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setIsEnrolled(true);
      alert('Successfully enrolled in the course!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to enroll');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse h-12 w-12 bg-medical-primary rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading course details...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white flex items-center justify-center">
        <p className="text-gray-600 text-lg">Course not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-background via-white to-medical-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Course Image */}
          <div className="md:col-span-2">
            <div className="glass rounded-3xl overflow-hidden h-96">
              <img 
                src={course.thumbnail} 
                alt={course.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Course Info Card */}
          <div className="glass rounded-3xl p-6 h-fit">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-medical-textPrimary mb-2">
                {course.title}
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">⭐ {course.rating || 4.5}</span>
                <span className="text-gray-600">({course.reviews?.length || 0} reviews)</span>
              </div>
            </div>

            {/* Price & Enrollment */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <p className="text-4xl font-bold text-medical-primary mb-4">
                ${course.price || 'Free'}
              </p>
              {!isEnrolled && (
                <button 
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="w-full gradient-medical text-white font-bold py-3 rounded-2xl hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                >
                  {enrolling ? 'Enrolling...' : 'Enroll Now'}
                </button>
              )}
              {isEnrolled && (
                <button className="w-full bg-green-500 text-white font-bold py-3 rounded-2xl">
                  ✓ Enrolled
                </button>
              )}
            </div>

            {/* Course Stats */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">📚 Lessons</span>
                <span className="font-semibold">{lessons.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">👥 Students</span>
                <span className="font-semibold">{course.enrollments || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">⏱ Duration</span>
                <span className="font-semibold">{course.duration || 'Self-paced'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">📅 Level</span>
                <span className="font-semibold">{course.level || 'Intermediate'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Course Description */}
        <div className="glass rounded-3xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-medical-textPrimary mb-4">About this Course</h2>
          <p className="text-gray-700 leading-relaxed mb-6">{course.description}</p>
          
          <h3 className="text-xl font-bold text-medical-textPrimary mb-3">What You'll Learn</h3>
          <ul className="space-y-2">
            {course.learningOutcomes?.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-700">
                <span className="text-medical-primary mt-1">✓</span>
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Lessons */}
        <div className="glass rounded-3xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Course Content</h2>
          <div className="space-y-3">
            {lessons.map((lesson, idx) => (
              <div 
                key={lesson._id}
                className="border border-gray-200 rounded-2xl p-4 hover:bg-gray-50 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 text-2xl">📖</div>
                  <div className="flex-grow">
                    <h4 className="font-semibold text-medical-textPrimary">{lesson.title}</h4>
                    <p className="text-sm text-gray-600">{lesson.duration || 'N/A'} mins</p>
                  </div>
                  {isEnrolled && (
                    <a 
                      href={`/lessons/${lesson._id}`}
                      className="px-4 py-2 bg-medical-primary text-white rounded-lg hover:opacity-90 transition-all"
                    >
                      Play
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Instructor */}
        <div className="glass rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Instructor</h2>
          <div className="flex items-start gap-6">
            <img 
              src={course.instructorId?.avatar || '/default-avatar.png'}
              alt={course.instructorId?.name}
              className="w-24 h-24 rounded-2xl"
            />
            <div className="flex-grow">
              <h3 className="text-xl font-bold text-medical-textPrimary">
                {course.instructorId?.name}
              </h3>
              <p className="text-medical-primary font-semibold mb-2">
                {course.instructorId?.specialization}
              </p>
              <p className="text-gray-700">{course.instructorId?.bio}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
