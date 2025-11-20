import { useState, useEffect } from 'react';
import axios from 'axios';
import authStore from '../store/authStore';

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const { token } = authStore();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const params = {
          search: searchTerm,
          category: filterCategory !== 'all' ? filterCategory : undefined,
          sort: sortBy
        };
        
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/courses`,
          { 
            headers: { Authorization: `Bearer ${token}` },
            params
          }
        );
        setCourses(response.data.courses || []);
      } catch (error) {
        console.error('Failed to fetch courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [token, searchTerm, filterCategory, sortBy]);

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'anatomy', name: 'Anatomy' },
    { id: 'physiology', name: 'Physiology' },
    { id: 'pharmacology', name: 'Pharmacology' },
    { id: 'surgery', name: 'Surgery' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass rounded-3xl h-80 animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-background via-white to-medical-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-medical-textPrimary mb-2">
            Medical Courses
          </h1>
          <p className="text-gray-600">Explore our comprehensive medical education programs</p>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Search */}
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="glass rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary text-gray-700 placeholder-gray-500"
          />

          {/* Category Filter */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="glass rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary text-gray-700"
          >
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="glass rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary text-gray-700"
          >
            <option value="rating">Highest Rated</option>
            <option value="popular">Most Popular</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* Courses Grid */}
        {courses.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No courses found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(course => (
              <a 
                key={course._id}
                href={`/courses/${course._id}`}
                className="group glass rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                {/* Course Image */}
                <div className="relative h-48 bg-gradient-to-br from-medical-primary to-medical-secondary overflow-hidden">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm font-semibold text-medical-primary">
                    ⭐ {course.rating || 4.5}
                  </div>
                </div>

                {/* Course Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-medical-textPrimary mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">📚 {course.lessons?.length || 0} lessons</span>
                    <span className="flex items-center gap-1">👥 {course.enrollments || 0} students</span>
                  </div>

                  {/* Instructor */}
                  <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
                    <img 
                      src={course.instructorId?.avatar || '/default-avatar.png'}
                      alt={course.instructorId?.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="text-sm text-gray-700">{course.instructorId?.name}</span>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-medical-primary">
                      ${course.price || 'Free'}
                    </span>
                    <button className="bg-medical-primary text-white px-4 py-2 rounded-xl hover:bg-opacity-90 transition-all duration-300">
                      View →
                    </button>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
