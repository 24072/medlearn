const Quiz = require('../models/Quiz');
const Course = require('../models/Course');
const User = require('../models/User');

// Get quiz by ID with questions
exports.getQuizById = async (req, res) => {
  try {
    const { quizId } = req.params;
    
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json({
      success: true,
      quiz
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quiz', error: error.message });
  }
};

// Get quizzes by course
exports.getQuizzesByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    
    const quizzes = await Quiz.find({ courseId }).select('-questions');
    
    res.json({
      success: true,
      count: quizzes.length,
      quizzes
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quizzes', error: error.message });
  }
};

// Submit quiz answers and get score
exports.submitQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { answers } = req.body; // Array of { questionId, selectedAnswer }
    const userId = req.user.id;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Calculate score
    let correctAnswers = 0;
    const answerDetails = [];

    answers.forEach(answer => {
      const question = quiz.questions.find(q => q._id.toString() === answer.questionId);
      if (question) {
        const isCorrect = question.correctAnswer === answer.selectedAnswer;
        if (isCorrect) correctAnswers++;
        
        answerDetails.push({
          questionId: answer.questionId,
          selectedAnswer: answer.selectedAnswer,
          correctAnswer: question.correctAnswer,
          isCorrect
        });
      }
    });

    const percentage = Math.round((correctAnswers / quiz.questions.length) * 100);
    const passed = percentage >= quiz.passingScore;

    // Save result
    const quizResult = {
      userId,
      quizId,
      score: percentage,
      correctAnswers,
      totalQuestions: quiz.questions.length,
      passed,
      submittedAt: new Date(),
      answers: answerDetails
    };

    // Store in user's quiz results (if tracking)
    const user = await User.findById(userId);
    if (!user.quizResults) {
      user.quizResults = [];
    }
    user.quizResults.push(quizResult);
    await user.save();

    res.json({
      success: true,
      message: passed ? 'Quiz passed!' : 'Quiz failed. Try again!',
      score: percentage,
      correctAnswers,
      totalQuestions: quiz.questions.length,
      passed,
      details: answerDetails
    });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting quiz', error: error.message });
  }
};

// Get leaderboard for a quiz
exports.getQuizLeaderboard = async (req, res) => {
  try {
    const { quizId } = req.params;
    const limit = req.query.limit || 10;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Get leaderboard from users' quiz results
    const users = await User.find()
      .select('name email quizResults profileImage')
      .lean();

    // Build leaderboard
    const leaderboard = users
      .map(user => {
        const userQuizResult = user.quizResults?.find(r => r.quizId === quizId);
        return {
          userId: user._id,
          name: user.name,
          email: user.email,
          profileImage: user.profileImage,
          score: userQuizResult?.score || 0,
          correctAnswers: userQuizResult?.correctAnswers || 0,
          submittedAt: userQuizResult?.submittedAt
        };
      })
      .filter(entry => entry.submittedAt) // Only users who submitted
      .sort((a, b) => {
        // Sort by score desc, then by date asc (faster)
        if (b.score !== a.score) return b.score - a.score;
        return new Date(a.submittedAt) - new Date(b.submittedAt);
      })
      .slice(0, limit);

    res.json({
      success: true,
      quizId,
      count: leaderboard.length,
      leaderboard
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching leaderboard', error: error.message });
  }
};

// Create quiz (instructor only)
exports.createQuiz = async (req, res) => {
  try {
    const { courseId, title, description, questions, timeLimit, passingScore } = req.body;
    const instructorId = req.user.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructorId.toString() !== instructorId) {
      return res.status(403).json({ message: 'Not authorized to create quiz for this course' });
    }

    const quiz = new Quiz({
      courseId,
      title,
      description,
      questions,
      timeLimit: timeLimit || 30,
      passingScore: passingScore || 70,
      createdBy: instructorId,
      createdAt: new Date()
    });

    await quiz.save();

    res.status(201).json({
      success: true,
      message: 'Quiz created successfully',
      quiz
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating quiz', error: error.message });
  }
};

// Update quiz (instructor only)
exports.updateQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { title, description, questions, timeLimit, passingScore } = req.body;
    const instructorId = req.user.id;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    if (quiz.createdBy.toString() !== instructorId) {
      return res.status(403).json({ message: 'Not authorized to update this quiz' });
    }

    if (title) quiz.title = title;
    if (description) quiz.description = description;
    if (questions) quiz.questions = questions;
    if (timeLimit) quiz.timeLimit = timeLimit;
    if (passingScore) quiz.passingScore = passingScore;
    quiz.updatedAt = new Date();

    await quiz.save();

    res.json({
      success: true,
      message: 'Quiz updated successfully',
      quiz
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating quiz', error: error.message });
  }
};

// Get user's quiz history
exports.getUserQuizHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select('quizResults');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Sort by date descending
    const history = (user.quizResults || []).sort((a, b) => 
      new Date(b.submittedAt) - new Date(a.submittedAt)
    );

    res.json({
      success: true,
      count: history.length,
      history
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quiz history', error: error.message });
  }
};
