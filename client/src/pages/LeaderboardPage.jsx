import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import Leaderboard from '../components/Leaderboard';
import Button from '../components/Button';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [winner, setWinner] = useState(null);
  const [showConfetti, setShowConfetti] = useState(true);
  const { gameCode } = useParams();
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  useEffect(() => {
    const storedLeaderboard = localStorage.getItem('leaderboard');
    if (storedLeaderboard) {
      const data = JSON.parse(storedLeaderboard);
      setLeaderboard(data);
      if (data.length > 0) {
        setWinner(data[0]);
      }
    }

    const confettiTimer = setTimeout(() => {
      setShowConfetti(false);
    }, 3000);

    return () => clearTimeout(confettiTimer);
  }, []);

  const userRank = leaderboard.findIndex(p => p.username === username) + 1;
  const userScore = leaderboard.find(p => p.username === username)?.score || 0;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen p-6 relative overflow-hidden">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          numberOfPieces={200}
          gravity={0.8}
        />
      )}

      <div className="max-w-2xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.h1
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-5xl font-black text-white mb-2"
            >
              🏆 Quiz Complete!
            </motion.h1>
            <p className="text-white opacity-80 text-lg">
              Great job! Here are the final results
            </p>
          </motion.div>

          {/* Winner Card */}
          {winner && winner.username === username && (
            <motion.div
              variants={itemVariants}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-2xl shadow-2xl p-8 text-center text-white"
            >
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-4"
              >
                🎉
              </motion.div>
              <h2 className="text-3xl font-bold mb-2">You Won!</h2>
              <p className="text-lg opacity-90">
                Congratulations on your victory!
              </p>
            </motion.div>
          )}

          {/* Your Score Card */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-gray-600 mb-4">Your Results</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-indigo-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm font-semibold">Your Rank</p>
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-3xl font-bold text-indigo-600"
                >
                  #{userRank}
                </motion.p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm font-semibold">Your Score</p>
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-3xl font-bold text-purple-600"
                >
                  {userScore}
                </motion.p>
              </div>
            </div>
          </motion.div>

          {/* Leaderboard */}
          <motion.div variants={itemVariants}>
            <Leaderboard players={leaderboard} isAnimating={true} />
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="space-y-3"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/')}
              className="w-full"
            >
              Back to Home
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/dashboard')}
              className="w-full"
            >
              View My Quizzes
            </Button>
          </motion.div>

          {/* Share Results */}
          <motion.div
            variants={itemVariants}
            className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 text-center text-white"
          >
            <p className="text-sm opacity-80">
              Game Code: <span className="font-bold text-lg">{gameCode}</span>
            </p>
            <p className="text-sm opacity-60 mt-2">
              Share this code with others to let them play again
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
