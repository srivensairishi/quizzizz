import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Timer = ({ duration = 30, onTimeUp, onTimeChange }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp?.();
      return;
    }

    const timer = setTimeout(() => {
      const newTime = timeLeft - 1;
      setTimeLeft(newTime);
      onTimeChange?.(newTime);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, onTimeUp, onTimeChange]);

  const percentage = (timeLeft / duration) * 100;
  const isWarning = timeLeft <= 10;
  const isCritical = timeLeft <= 5;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex flex-col items-center justify-center"
    >
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="8"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={isCritical ? '#ef4444' : isWarning ? '#f59e0b' : '#22c55e'}
            strokeWidth="8"
            strokeDasharray={`${percentage * 2.83} 283`}
            animate={{ strokeDasharray: `${percentage * 2.83} 283` }}
            transition={{ duration: 0.5 }}
          />
        </svg>
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{
            scale: isCritical ? [1, 1.1, 1] : 1,
          }}
          transition={{
            duration: isCritical ? 0.6 : 1,
            repeat: isCritical ? Infinity : 0,
          }}
        >
          <span
            className={`text-4xl font-bold ${
              isCritical ? 'text-red-500' : isWarning ? 'text-yellow-500' : 'text-green-500'
            }`}
          >
            {timeLeft}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Timer;
