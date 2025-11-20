const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

// Get all lessons for a course
exports.getLessonsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    
    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const lessons = await Lesson.find({ courseId })
      .select('-"3dModels"') // Exclude large 3D models from list view
      .sort({ order: 1 });

    res.json({
      success: true,
      count: lessons.length,
      lessons
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching lessons', error: error.message });
  }
};

// Get single lesson by ID
exports.getLessonById = async (req, res) => {
  try {
    const { lessonId } = req.params;
    
    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    // Increment view count
    lesson.viewCount = (lesson.viewCount || 0) + 1;
    await lesson.save();

    res.json({
      success: true,
      lesson
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching lesson', error: error.message });
  }
};

// Create new lesson (instructor only)
exports.createLesson = async (req, res) => {
  try {
    const { courseId, title, description, videoUrl, duration, resources } = req.body;
    const thirdDModels = req.body['3dModels'];
    const instructorId = req.user.id;

    // Verify course exists and user is instructor
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructorId.toString() !== instructorId) {
      return res.status(403).json({ message: 'Not authorized to add lessons to this course' });
    }

    // Get next order number
    const lessonCount = await Lesson.countDocuments({ courseId });
    
    const lesson = new Lesson({
      courseId,
      title,
      description,
      videoUrl,
      duration,
      resources: resources || [],
      '3dModels': thirdDModels || [],
      order: lessonCount + 1,
      createdAt: new Date()
    });

    await lesson.save();

    // Add lesson to course
    course.lessons.push(lesson._id);
    await course.save();

    res.status(201).json({
      success: true,
      message: 'Lesson created successfully',
      lesson
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating lesson', error: error.message });
  }
};

// Update lesson (instructor only)
exports.updateLesson = async (req, res) => {
  try {
    const { lessonId } = req.params;
    const { title, description, videoUrl, duration, resources } = req.body;
    const models = req.body['3dModels'];
    const instructorId = req.user.id;

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    const course = await Course.findById(lesson.courseId);
    if (course.instructorId.toString() !== instructorId) {
      return res.status(403).json({ message: 'Not authorized to update this lesson' });
    }

    // Update fields
    if (title) lesson.title = title;
    if (description) lesson.description = description;
    if (videoUrl) lesson.videoUrl = videoUrl;
    if (duration) lesson.duration = duration;
    if (resources) lesson.resources = resources;
    if (models) lesson['3dModels'] = models;

    lesson.updatedAt = new Date();
    await lesson.save();

    res.json({
      success: true,
      message: 'Lesson updated successfully',
      lesson
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating lesson', error: error.message });
  }
};

// Delete lesson (instructor only)
exports.deleteLesson = async (req, res) => {
  try {
    const { lessonId } = req.params;
    const instructorId = req.user.id;

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    const course = await Course.findById(lesson.courseId);
    if (course.instructorId.toString() !== instructorId) {
      return res.status(403).json({ message: 'Not authorized to delete this lesson' });
    }

    // Remove lesson from course
    course.lessons = course.lessons.filter(id => id.toString() !== lessonId);
    await course.save();

    await Lesson.findByIdAndDelete(lessonId);

    res.json({
      success: true,
      message: 'Lesson deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting lesson', error: error.message });
  }
};

// Mark lesson as completed
exports.markLessonComplete = async (req, res) => {
  try {
    const { lessonId } = req.params;
    const userId = req.user.id;

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    // Add user to completedBy if not already there
    if (!lesson.completedBy.includes(userId)) {
      lesson.completedBy.push(userId);
      await lesson.save();
    }

    res.json({
      success: true,
      message: 'Lesson marked as complete',
      completedCount: lesson.completedBy.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Error marking lesson complete', error: error.message });
  }
};
