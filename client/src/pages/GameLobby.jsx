import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { gameAPI } from '../utils/api';
import { gameSocketEvents, initSocket } from '../utils/socket';

const GameLobby = () => {
  const [gameSession, setGameSession] = useState(null);
  const [players, setPlayers] = useState([]);
  const [isHost, setIsHost] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { gameCode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    loadGameSession();
    setupSocketListeners();

    return () => {
      gameSocketEvents.offPlayerJoined();
      gameSocketEvents.offQuizStarted();
      gameSocketEvents.offError();
    };
  }, [gameCode]);

  const loadGameSession = async () => {
    try {
      const response = await gameAPI.getByCode(gameCode);
      setGameSession(response.data);
      setPlayers(response.data.players || []);
      
      // Check if current user is host (for now, first player to load is considered host)
      const username = localStorage.getItem('username');
      setIsHost(response.data.hostId === 'host' || response.data.players.length === 1);
    } catch (err) {
      setError('Game not found');
      navigate('/join');
    } finally {
      setLoading(false);
    }
  };

  const setupSocketListeners = () => {
    initSocket();

    gameSocketEvents.onPlayerJoined((data) => {
      setPlayers(data.players);
    });

    gameSocketEvents.onQuizStarted((data) => {
      navigate(`/play/${gameCode}`);
    });

    gameSocketEvents.onError((error) => {
      setError(error.message);
    });
  };

  const handleStartQuiz = () => {
    if (players.length === 0) {
      alert('At least one player must be in the lobby');
      return;
    }
    gameSocketEvents.startQuiz(gameCode);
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

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-500 text-white p-4 rounded-lg mb-6"
          >
            {error}
          </motion.div>
        )}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Game Info Card */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-lg p-8 text-center"
          >
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Game Lobby</h1>
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl p-6 mb-6">
              <p className="text-gray-200 mb-2">Game Code</p>
              <p className="text-5xl font-black tracking-widest">{gameCode}</p>
            </div>
            <p className="text-gray-600">
              Share this code with other players to let them join the game
            </p>
          </motion.div>

          {/* Players List */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Players Joined ({players.length})
              </h2>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-3xl"
              >
                👥
              </motion.div>
            </div>

            {players.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>Waiting for players to join...</p>
              </div>
            ) : (
              <div className="space-y-2">
                {players.map((player, index) => (
                  <motion.div
                    key={player.socketId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg flex items-center gap-4"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{player.username}</p>
                      <p className="text-sm text-gray-500">Ready</p>
                    </div>
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-2xl"
                    >
                      ✓
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="space-y-4"
          >
            {isHost && (
              <Button
                variant="success"
                size="lg"
                onClick={handleStartQuiz}
                disabled={players.length === 0}
                className="w-full"
              >
                🎮 Start Quiz
              </Button>
            )}
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/')}
              className="w-full"
            >
              Leave Lobby
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default GameLobby;
