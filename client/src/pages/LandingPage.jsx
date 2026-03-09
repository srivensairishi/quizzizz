import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const LandingPage = () => {
  const navigate = useNavigate();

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
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-2xl"
      >
        {/* Logo/Title */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-7xl font-black text-white mb-4 drop-shadow-lg">
            Quizzizz
          </h1>
          <p className="text-2xl text-white opacity-90">
            Make Learning Fun & Interactive!
          </p>
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants} className="mb-12">
          <p className="text-lg text-white opacity-80 leading-relaxed">
            Create engaging quizzes, challenge your friends, and climb the leaderboard with
            real-time gameplay and exciting animations.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Create Quiz Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 hover:bg-opacity-20 transition-all"
          >
            <div className="text-5xl mb-4">📝</div>
            <h2 className="text-2xl font-bold text-white mb-3">Create Quiz</h2>
            <p className="text-white opacity-80 mb-6">
              Build your own quizzes and host live games for your class or friends
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/dashboard')}
              className="w-full"
            >
              Get Started
            </Button>
          </motion.div>

          {/* Join Quiz Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 hover:bg-opacity-20 transition-all"
          >
            <div className="text-5xl mb-4">🎮</div>
            <h2 className="text-2xl font-bold text-white mb-3">Join Game</h2>
            <p className="text-white opacity-80 mb-6">
              Enter a game code and play live quizzes with real-time leaderboard
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/join')}
              className="w-full"
            >
              Join Now
            </Button>
          </motion.div>
        </motion.div>

        {/* Features */}
        <motion.div variants={itemVariants} className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-white">
            <div className="text-3xl mb-2">⚡</div>
            <p className="font-semibold">Real-Time</p>
            <p className="text-sm opacity-70">Live gameplay with instant feedback</p>
          </div>
          <div className="text-white">
            <div className="text-3xl mb-2">🎨</div>
            <p className="font-semibold">Beautiful Design</p>
            <p className="text-sm opacity-70">Colorful and playful interface</p>
          </div>
          <div className="text-white">
            <div className="text-3xl mb-2">🏆</div>
            <p className="font-semibold">Leaderboards</p>
            <p className="text-sm opacity-70">Compete and climb rankings</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
