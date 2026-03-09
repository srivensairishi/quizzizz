import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const initSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  }
  return socket;
};

export const getSocket = () => {
  if (!socket) {
    return initSocket();
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Game events
export const gameSocketEvents = {
  // Emit events
  joinGame: (gameCode, username) => {
    getSocket().emit('join-game', { gameCode, username });
  },
  startQuiz: (gameCode) => {
    getSocket().emit('start-quiz', { gameCode });
  },
  submitAnswer: (gameCode, username, answer, answeredAtMs) => {
    getSocket().emit('submit-answer', { gameCode, username, answer, answeredAtMs });
  },
  nextQuestion: (gameCode) => {
    getSocket().emit('next-question', { gameCode });
  },
  getLeaderboard: (gameCode) => {
    getSocket().emit('get-leaderboard', { gameCode });
  },
  leaveGame: (gameCode, username) => {
    getSocket().emit('leave-game', { gameCode, username });
  },

  // Listen events
  onJoinSuccess: (callback) => {
    getSocket().on('join-success', callback);
  },
  onPlayerJoined: (callback) => {
    getSocket().on('player-joined', callback);
  },
  onQuizStarted: (callback) => {
    getSocket().on('quiz-started', callback);
  },
  onAnswerSubmitted: (callback) => {
    getSocket().on('answer-submitted', callback);
  },
  onQuestionUpdated: (callback) => {
    getSocket().on('question-updated', callback);
  },
  onQuizEnded: (callback) => {
    getSocket().on('quiz-ended', callback);
  },
  onLeaderboardUpdated: (callback) => {
    getSocket().on('leaderboard-updated', callback);
  },
  onPlayerLeft: (callback) => {
    getSocket().on('player-left', callback);
  },
  onError: (callback) => {
    getSocket().on('error', callback);
  },

  // Remove listeners
  offJoinSuccess: () => {
    getSocket().off('join-success');
  },
  offPlayerJoined: () => {
    getSocket().off('player-joined');
  },
  offQuizStarted: () => {
    getSocket().off('quiz-started');
  },
  offAnswerSubmitted: () => {
    getSocket().off('answer-submitted');
  },
  offQuestionUpdated: () => {
    getSocket().off('question-updated');
  },
  offQuizEnded: () => {
    getSocket().off('quiz-ended');
  },
  offLeaderboardUpdated: () => {
    getSocket().off('leaderboard-updated');
  },
  offPlayerLeft: () => {
    getSocket().off('player-left');
  },
  offError: () => {
    getSocket().off('error');
  },
};

export default getSocket;
