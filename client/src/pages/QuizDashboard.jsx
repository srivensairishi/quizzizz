import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import QuizCard from '../components/QuizCard';
import Button from '../components/Button';
import { quizAPI, gameAPI } from '../utils/api';

const QuizDashboard = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const response = await quizAPI.getAll();
      setQuizzes(response.data);
    } catch (err) {
      setError('Failed to load quizzes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (quizId) => {
    if (window.confirm('Are you sure you want to delete this quiz?')) {
      try {
        await quizAPI.delete(quizId);
        setQuizzes(quizzes.filter(q => q._id !== quizId));
      } catch (err) {
        alert('Failed to delete quiz');
      }
    }
  };

  const handleHost = async (quizId) => {
    try {
      const response = await gameAPI.startGame(quizId, 'host');
      navigate(`/lobby/${response.data.gameCode}`);
    } catch (err) {
      alert('Failed to start game');
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold text-white">My Quizzes</h1>
            <Button
              variant="success"
              size="lg"
              onClick={() => navigate('/create-quiz')}
            >
              + Create New Quiz
            </Button>
          </div>
          <p className="text-white opacity-80">
            Manage your quizzes and start hosting games
          </p>
        </motion.div>

        {/* Content */}
        {loading && (
          <div className="text-center py-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl inline-block"
            >
              ⚙️
            </motion.div>
            <p className="text-white mt-4">Loading quizzes...</p>
          </div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-500 text-white p-4 rounded-lg mb-6"
          >
            {error}
          </motion.div>
        )}

        {!loading && quizzes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 bg-white bg-opacity-10 backdrop-blur-md rounded-2xl"
          >
            <div className="text-5xl mb-4">📚</div>
            <p className="text-white text-xl mb-6">No quizzes yet</p>
            <Button
              variant="secondary"
              onClick={() => navigate('/create-quiz')}
            >
              Create Your First Quiz
            </Button>
          </motion.div>
        )}

        {!loading && quizzes.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz._id}
                quiz={quiz}
                onEdit={() => navigate(`/edit-quiz/${quiz._id}`)}
                onDelete={() => handleDelete(quiz._id)}
                onHost={() => handleHost(quiz._id)}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default QuizDashboard;
