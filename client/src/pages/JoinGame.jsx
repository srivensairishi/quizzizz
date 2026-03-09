import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { gameAPI } from '../utils/api';
import { initSocket, gameSocketEvents } from '../utils/socket';

const JoinGame = () => {
  const [gameCode, setGameCode] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleJoinGame = async (e) => {
    e.preventDefault();
    setError('');

    if (!gameCode.trim()) {
      setError('Please enter a game code');
      return;
    }

    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }

    try {
      setLoading(true);

      // Verify game exists
      await gameAPI.getByCode(gameCode);

      // Initialize socket and join game
      const socket = initSocket();

      // Set up listener for successful join
      gameSocketEvents.onJoinSuccess((data) => {
        localStorage.setItem('gameCode', gameCode);
        localStorage.setItem('username', username);
        navigate(`/lobby/${gameCode}`);
      });

      // Set up error listener
      gameSocketEvents.onError((error) => {
        setError(error.message || 'Failed to join game');
        setLoading(false);
      });

      // Emit join event
      gameSocketEvents.joinGame(gameCode, username);
    } catch (err) {
      setError(err.response?.data?.error || 'Game not found');
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        {/* Back Button */}
        <motion.button
          variants={itemVariants}
          onClick={() => navigate('/')}
          className="text-white opacity-80 hover:opacity-100 mb-6 flex items-center gap-2"
        >
          ← Back to Home
        </motion.button>

        {/* Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-3xl shadow-2xl p-8"
        >
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎮</div>
            <h1 className="text-3xl font-bold text-gray-800">Join Game</h1>
            <p className="text-gray-600 mt-2">Enter the game code to play</p>
          </div>

          <form onSubmit={handleJoinGame} className="space-y-4">
            {/* Game Code Input */}
            <motion.div variants={itemVariants}>
              <label className="block text-gray-700 font-semibold mb-2">Game Code</label>
              <input
                type="text"
                value={gameCode}
                onChange={(e) => setGameCode(e.target.value.toUpperCase())}
                placeholder="e.g., ABC123"
                maxLength="8"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-indigo-600 focus:outline-none text-center text-2xl tracking-widest font-bold"
              />
            </motion.div>

            {/* Username Input */}
            <motion.div variants={itemVariants}>
              <label className="block text-gray-700 font-semibold mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
                maxLength="20"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-indigo-600 focus:outline-none"
              />
            </motion.div>

            {/* Error Message */}
            {error && (
              <motion.div
                variants={itemVariants}
                className="bg-red-100 border-2 border-red-500 text-red-700 px-4 py-3 rounded-lg"
              >
                {error}
              </motion.div>
            )}

            {/* Join Button */}
            <motion.div variants={itemVariants} className="pt-4">
              <Button
                variant="primary"
                size="lg"
                type="submit"
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Joining...' : 'Join Game'}
              </Button>
            </motion.div>
          </form>

          {/* Footer */}
          <motion.div variants={itemVariants} className="text-center mt-6 pt-6 border-t border-gray-200">
            <p className="text-gray-600">
              Don't have a code? Ask the host to share the game code!
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default JoinGame;
