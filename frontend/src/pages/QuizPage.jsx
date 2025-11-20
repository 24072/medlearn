import { useState, useEffect } from 'react';
import axios from 'axios';
import authStore from '../store/authStore';

export default function QuizPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const { token } = authStore();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/quiz`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setQuizzes(response.data.quizzes || []);
      } catch (error) {
        console.error('Failed to fetch quizzes:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchQuizzes();
  }, [token]);

  useEffect(() => {
    if (!selectedQuiz || !timeLeft) return;
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    if (timeLeft === 0) handleSubmitQuiz();
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const startQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setAnswers({});
    setResult(null);
    setTimeLeft(quiz.timeLimit * 60);
  };

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleSubmitQuiz = async () => {
    setSubmitting(true);
    try {
      const formattedAnswers = Object.entries(answers).map(([questionId, selectedAnswer]) => ({
        questionId,
        selectedAnswer
      }));

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/quiz/${selectedQuiz._id}/submit`,
        { answers: formattedAnswers },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setResult(response.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse h-12 w-12 bg-medical-primary rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading quizzes...</p>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white py-12 px-4">
        <div className="max-w-2xl mx-auto glass rounded-3xl p-8 text-center">
          <div className="text-6xl mb-4">{result.passed ? '🎉' : '📚'}</div>
          <h1 className="text-4xl font-bold text-medical-textPrimary mb-2">
            {result.passed ? 'Quiz Passed!' : 'Try Again'}
          </h1>
          <p className="text-gray-600 mb-8">
            You scored <span className="text-2xl font-bold text-medical-primary">{result.score}%</span>
          </p>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="border-2 border-medical-primary rounded-2xl p-4">
              <p className="text-gray-600 text-sm">Correct Answers</p>
              <p className="text-3xl font-bold text-medical-primary">{result.correctAnswers}/{result.totalQuestions}</p>
            </div>
            <div className="border-2 border-green-500 rounded-2xl p-4">
              <p className="text-gray-600 text-sm">Passing Score</p>
              <p className="text-3xl font-bold text-green-600">70%</p>
            </div>
          </div>

          {result.details && (
            <div className="mb-8 space-y-4 text-left max-h-96 overflow-y-auto">
              {result.details.map((detail, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl ${
                    detail.isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                  }`}
                >
                  <p className="font-semibold text-gray-700 mb-2">Question {idx + 1}</p>
                  <p className={detail.isCorrect ? 'text-green-700' : 'text-red-700'}>
                    {detail.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Your answer: {detail.selectedAnswer}
                  </p>
                  {!detail.isCorrect && (
                    <p className="text-sm text-green-700 mt-1">
                      Correct answer: {detail.correctAnswer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => {
                startQuiz(selectedQuiz);
              }}
              className="w-full gradient-medical text-white font-bold py-3 rounded-2xl hover:shadow-lg transition-all duration-300"
            >
              Retake Quiz
            </button>
            <button
              onClick={() => setSelectedQuiz(null)}
              className="w-full border-2 border-medical-primary text-medical-primary font-bold py-3 rounded-2xl hover:bg-medical-background transition-all duration-300"
            >
              Back to Quizzes
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedQuiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-background to-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Quiz Header */}
          <div className="glass rounded-3xl p-6 mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-medical-textPrimary mb-2">
                {selectedQuiz.title}
              </h1>
              <p className="text-gray-600">{selectedQuiz.questions?.length} Questions</p>
            </div>
            <div className={`text-3xl font-bold ${timeLeft <= 300 ? 'text-red-600 animate-pulse' : 'text-medical-primary'}`}>
              ⏱ {formatTime(timeLeft)}
            </div>
          </div>

          {/* Quiz Questions */}
          <div className="space-y-6">
            {selectedQuiz.questions?.map((question, idx) => (
              <div key={question._id} className="glass rounded-3xl p-8">
                <h2 className="text-lg font-bold text-medical-textPrimary mb-6">
                  Question {idx + 1}: {question.question}
                </h2>

                <div className="space-y-3">
                  {question.options?.map((option, optIdx) => (
                    <label
                      key={optIdx}
                      className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                        answers[question._id] === option
                          ? 'border-medical-primary bg-medical-background'
                          : 'border-gray-200 hover:border-medical-primary'
                      }`}
                    >
                      <input
                        type="radio"
                        name={question._id}
                        value={option}
                        checked={answers[question._id] === option}
                        onChange={() => handleAnswerSelect(question._id, option)}
                        className="w-5 h-5 accent-medical-primary"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={handleSubmitQuiz}
              disabled={submitting || Object.keys(answers).length !== selectedQuiz.questions?.length}
              className="flex-1 gradient-medical text-white font-bold py-4 rounded-2xl hover:shadow-lg transition-all duration-300 disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Quiz'}
            </button>
            <button
              onClick={() => setSelectedQuiz(null)}
              className="flex-1 border-2 border-medical-primary text-medical-primary font-bold py-4 rounded-2xl hover:bg-medical-background transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-background via-white to-medical-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-medical-textPrimary mb-2">Medical Quizzes</h1>
        <p className="text-gray-600 mb-8">Test your knowledge with our medical assessments</p>

        {quizzes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No quizzes available yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map(quiz => (
              <div key={quiz._id} className="glass rounded-3xl p-6 hover:shadow-lg transition-all duration-300">
                <h3 className="text-xl font-bold text-medical-textPrimary mb-3">
                  {quiz.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {quiz.description}
                </p>

                <div className="space-y-2 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-200">
                  <p>📝 {quiz.questions?.length || 0} questions</p>
                  <p>⏱ {quiz.timeLimit} minutes</p>
                  <p>✓ Passing: {quiz.passingScore}%</p>
                </div>

                <button
                  onClick={() => startQuiz(quiz)}
                  className="w-full gradient-medical text-white font-bold py-3 rounded-2xl hover:shadow-lg transition-all duration-300"
                >
                  Start Quiz
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
