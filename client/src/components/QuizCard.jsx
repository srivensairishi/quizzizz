import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const QuizCard = ({ quiz, onEdit, onDelete, onHost }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
    >
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{quiz.title}</h3>
        <p className="text-gray-600 text-sm line-clamp-2">{quiz.description}</p>
      </div>

      <div className="mb-4 flex items-center justify-between text-gray-600">
        <span className="text-sm">
          <span className="font-semibold text-indigo-600">{quiz.questions?.length || 0}</span> questions
        </span>
        <span className="text-xs text-gray-500">
          {new Date(quiz.createdAt).toLocaleDateString()}
        </span>
      </div>

      <div className="flex gap-2">
        {onHost && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onHost}
            className="flex-1 bg-gradient-to-r from-green-400 to-green-600 text-white font-bold py-2 px-4 rounded-lg hover:shadow-lg transition-all"
          >
            Start Game
          </motion.button>
        )}
        {onEdit && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onEdit}
            className="flex-1 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-all"
          >
            Edit
          </motion.button>
        )}
        {onDelete && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onDelete}
            className="flex-1 bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-all"
          >
            Delete
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default QuizCard;
