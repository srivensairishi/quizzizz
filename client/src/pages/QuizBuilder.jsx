import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button';
import { quizAPI } from '../utils/api';

const QuizBuilder = () => {
  const [quizData, setQuizData] = useState({
    title: '',
    description: '',
    questions: [],
  });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      loadQuiz();
    }
  }, [id]);

  const loadQuiz = async () => {
    try {
      const response = await quizAPI.getById(id);
      setQuizData(response.data);
    } catch (err) {
      alert('Failed to load quiz');
      navigate('/dashboard');
    }
  };

  const handleQuizTitleChange = (e) => {
    setQuizData({ ...quizData, title: e.target.value });
  };

  const handleQuizDescriptionChange = (e) => {
    setQuizData({ ...quizData, description: e.target.value });
  };

  const addQuestion = () => {
    const newQuestion = {
      questionText: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      image: null,
    };
    setQuizData({
      ...quizData,
      questions: [...quizData.questions, newQuestion],
    });
    setCurrentQuestion(quizData.questions.length);
  };

  const deleteQuestion = (index) => {
    const newQuestions = quizData.questions.filter((_, i) => i !== index);
    setQuizData({ ...quizData, questions: newQuestions });
    if (currentQuestion >= newQuestions.length) {
      setCurrentQuestion(Math.max(0, newQuestions.length - 1));
    }
  };

  const updateQuestion = (field, value) => {
    const newQuestions = [...quizData.questions];
    newQuestions[currentQuestion] = {
      ...newQuestions[currentQuestion],
      [field]: value,
    };
    setQuizData({ ...quizData, questions: newQuestions });
  };

  const updateOption = (index, value) => {
    const newQuestions = [...quizData.questions];
    const options = [...newQuestions[currentQuestion].options];
    options[index] = value;
    newQuestions[currentQuestion].options = options;
    setQuizData({ ...quizData, questions: newQuestions });
  };

  const handleSaveQuiz = async () => {
    if (!quizData.title.trim()) {
      alert('Please enter a quiz title');
      return;
    }

    if (quizData.questions.length === 0) {
      alert('Please add at least one question');
      return;
    }

    try {
      setLoading(true);
      if (id) {
        await quizAPI.update(id, quizData);
      } else {
        await quizAPI.create(quizData);
      }
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to save quiz');
    } finally {
      setLoading(false);
    }
  };

  const question = quizData.questions[currentQuestion];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            {id ? 'Edit Quiz' : 'Create Quiz'}
          </h1>
        </motion.div>

        {/* Quiz Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quiz Information</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Quiz Title *</label>
              <input
                type="text"
                value={quizData.title}
                onChange={handleQuizTitleChange}
                placeholder="Enter quiz title"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Description</label>
              <textarea
                value={quizData.description}
                onChange={handleQuizDescriptionChange}
                placeholder="Enter quiz description (optional)"
                rows="3"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none"
              />
            </div>
          </div>
        </motion.div>

        {/* Questions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Questions ({quizData.questions.length})
            </h2>
            <Button variant="success" onClick={addQuestion}>
              + Add Question
            </Button>
          </div>

          {quizData.questions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No questions yet. Click "Add Question" to get started.</p>
            </div>
          ) : (
            <div>
              {/* Question Tabs */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {quizData.questions.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentQuestion(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      currentQuestion === index
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Q{index + 1}
                  </motion.button>
                ))}
              </div>

              {/* Current Question Editor */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Question {currentQuestion + 1} *
                    </label>
                    <input
                      type="text"
                      value={question?.questionText || ''}
                      onChange={(e) => updateQuestion('questionText', e.target.value)}
                      placeholder="Enter question text"
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Question Image (Optional)
                    </label>
                    <input
                      type="text"
                      value={question?.image || ''}
                      onChange={(e) => updateQuestion('image', e.target.value)}
                      placeholder="Paste image URL (optional)"
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Answer Options *
                    </label>
                    <div className="space-y-2">
                      {question?.options.map((option, index) => (
                        <div key={index} className="flex gap-2">
                          <input
                            type="radio"
                            name="correct"
                            checked={question.correctAnswer === index}
                            onChange={() => updateQuestion('correctAnswer', index)}
                            className="w-5 h-5 mt-3 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => updateOption(index, e.target.value)}
                            placeholder={`Option ${String.fromCharCode(65 + index)}`}
                            className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {currentQuestion > 0 && (
                      <Button
                        variant="secondary"
                        onClick={() => setCurrentQuestion(currentQuestion - 1)}
                      >
                        ← Previous
                      </Button>
                    )}
                    <div className="flex-1" />
                    {currentQuestion < quizData.questions.length - 1 && (
                      <Button
                        variant="secondary"
                        onClick={() => setCurrentQuestion(currentQuestion + 1)}
                      >
                        Next →
                      </Button>
                    )}
                    <Button
                      variant="danger"
                      onClick={() => deleteQuestion(currentQuestion)}
                    >
                      Delete Question
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-4"
        >
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/dashboard')}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            variant="success"
            size="lg"
            onClick={handleSaveQuiz}
            disabled={loading}
            className="flex-1"
          >
            {loading ? 'Saving...' : 'Save Quiz'}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default QuizBuilder;
