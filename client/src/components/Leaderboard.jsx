import React from 'react';
import { motion } from 'framer-motion';

const Leaderboard = ({ players, isAnimating = false }) => {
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  const getMedalEmoji = (rank) => {
    switch (rank) {
      case 1:
        return '🥇';
      case 2:
        return '🥈';
      case 3:
        return '🥉';
      default:
        return `${rank}`;
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-2xl"
    >
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
          <h2 className="text-3xl font-bold">Leaderboard</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {players && players.length > 0 ? (
            players.map((player, index) => (
              <motion.div
                key={player.username}
                variants={itemVariants}
                animate={isAnimating ? 'visible' : 'visible'}
                className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-white">
                      {getMedalEmoji(index + 1)}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{player.username}</p>
                    <p className="text-sm text-gray-500">Rank #{index + 1}</p>
                  </div>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="text-right"
                >
                  <p className="text-3xl font-bold text-indigo-600">
                    {player.score || 0}
                  </p>
                  <p className="text-xs text-gray-500">points</p>
                </motion.div>
              </motion.div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              <p>No players yet</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Leaderboard;
