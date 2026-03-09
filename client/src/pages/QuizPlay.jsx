import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import Timer from '../components/Timer';
import OptionCard from '../components/OptionCard';
import { gameAPI } from '../utils/api';
import { gameSocketEvents, initSocket } from '../utils/socket';

const QuizPlay = () => {
  const [question, setQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameSession, setGameSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answeredAt, setAnsweredAt] = useState(0);
  const [timeOnQuestion, setTimeOnQuestion] = useState(0);
  const { gameCode } = useParams();
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  useEffect(() => {
    loadGameSession();
    setupSocketListeners();

    return () => {
      gameSocketEvents.offQuizStarted();
      gameSocketEvents.offAnswerSubmitted();
      gameSocketEvents.offQuestionUpdated();
      gameSocketEvents.offQuizEnded();
      gameSocketEvents.offError();
    };
  }, [gameCode]);

  const loadGameSession = async () => {
    try {
      const response = await gameAPI.getByCode(gameCode);
      setGameSession(response.data);
      setLoading(false);
    } catch (err) {
      navigate('/join');
    }
  };

  const setupSocketListeners = () => {
    initSocket();

    gameSocketEvents.onQuizStarted((data) => {
      setQuestion(data.question);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeOnQuestion(0);
    });

    gameSocketEvents.onAnswerSubmitted((data) => {
      if (data.username === username) {
        setIsCorrect(data.isCorrect);
        setShowResult(true);
        setAnsweredAt(answeredAt);
      }
    });

    gameSocketEvents.onQuestionUpdated((data) => {
      setQuestion(data.question);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeOnQuestion(0);
    });

    gameSocketEvents.onQuizEnded((data) => {
      localStorage.setItem('leaderboard', JSON.stringify(data.leaderboard));
      setTimeout(() => {
        navigate(`/leaderboard/${gameCode}`);
      }, 2000);
    });

    gameSocketEvents.onError((error) => {
      alert(error.message);
      navigate('/join');
    });
  };

  const handleSelectAnswer = (index) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) {
      alert('Please select an answer');
      return;
    }

    gameSocketEvents.submitAnswer(gameCode, username, selectedAnswer, answeredAt * 1000);
  };

  const handleTimeChange = (time) => {
    setTimeOnQuestion(time);
    setAnsweredAt(30 - time);
  };

  const handleTimeUp = () => {
    if (!showResult && selectedAnswer !== null) {
      handleSubmitAnswer();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl"
        >
          ⚙️
        </motion.div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center text-white">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl mb-4"
          >
            ⏳
          </motion.div>
          <p className="text-2xl">Waiting for the host to start the quiz...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Question Progress */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white text-center mb-8"
        >
          <p className="text-lg opacity-80">
            Question {question.questionNumber} of {question.totalQuestions}
          </p>
          <div className="w-full bg-white bg-opacity-20 rounded-full h-2 mt-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(question.questionNumber / question.totalQuestions) * 100}%` }}
              className="h-full bg-gradient-to-r from-green-400 to-blue-500"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-4 gap-6"
        >
          {/* Timer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-1 flex justify-center"
          >
            <Timer
              duration={30}
              onTimeUp={handleTimeUp}
              onTimeChange={handleTimeChange}
            />
          </motion.div>

          {/* Question and Options */}
          <div className="lg:col-span-3 space-y-6">
            {/* Question Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              {question.image && (
                <motion.img
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={question.image}
                  alt="Question"
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />
              )}

              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {question.questionText}
              </h2>
            </motion.div>

            {/* Options */}
            <div className="space-y-3">
              <AnimatePresence>
                {question.options.map((option, index) => (
                  <OptionCard
                    key={index}
                    option={option}
                    index={index}
                    isSelected={selectedAnswer === index}
                    isCorrect={index === question.correctAnswer || false}
                    showResult={showResult}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={showResult}
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* Result Message */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`p-6 rounded-xl text-center font-bold text-lg ${
                    isCorrect
                      ? 'bg-green-100 text-green-700 border-2 border-green-500'
                      : 'bg-red-100 text-red-700 border-2 border-red-500'
                  }`}
                >
                  {isCorrect ? '✓ Correct! Great job!' : '✗ Incorrect answer'}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            {!showResult && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className={`w-full py-3 rounded-xl font-bold text-white text-lg transition-all ${
                  selectedAnswer !== null
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                Submit Answer
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default QuizPlay;
