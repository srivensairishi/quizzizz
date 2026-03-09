import React from 'react';
import { motion } from 'framer-motion';

const OptionCard = ({
  option,
  index,
  isSelected,
  isCorrect,
  showResult,
  onClick,
  disabled
}) => {
  const getBackgroundColor = () => {
    if (!showResult) {
      return isSelected ? 'bg-indigo-600 text-white' : 'bg-white hover:bg-gray-50';
    }

    if (isCorrect) {
      return 'bg-green-500 text-white';
    }

    if (isSelected && !isCorrect) {
      return 'bg-red-500 text-white';
    }

    return 'bg-white';
  };

  const getBorderColor = () => {
    if (!showResult && isSelected) {
      return 'border-indigo-600';
    }
    if (showResult && isCorrect) {
      return 'border-green-500';
    }
    if (showResult && isSelected && !isCorrect) {
      return 'border-red-500';
    }
    return 'border-gray-200';
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={!disabled && !showResult ? { scale: 1.02 } : {}}
      whileTap={!disabled && !showResult ? { scale: 0.98 } : {}}
    >
      <button
        onClick={onClick}
        disabled={disabled || showResult}
        className={`w-full p-4 rounded-xl border-2 font-bold transition-all ${getBackgroundColor()} ${getBorderColor()} disabled:cursor-not-allowed`}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700">
            {optionLetters[index]}
          </div>
          <span className="text-lg">{option}</span>
          {showResult && isCorrect && <span className="ml-auto text-2xl">✓</span>}
          {showResult && isSelected && !isCorrect && <span className="ml-auto text-2xl">✗</span>}
        </div>
      </button>
    </motion.div>
  );
};

export default OptionCard;
