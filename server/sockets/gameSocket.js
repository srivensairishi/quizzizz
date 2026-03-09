const GameSession = require('../models/GameSession');
const Quiz = require('../models/Quiz');

const initializeGameSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Player joins game lobby
    socket.on('join-game', async (data) => {
      try {
        const { gameCode, username } = data;
        
        const gameSession = await GameSession.findOne({ gameCode });
        if (!gameSession) {
          socket.emit('error', { message: 'Game not found' });
          return;
        }

        // Check for duplicate usernames in this game
        const userExists = gameSession.players.some(p => p.username === username);
        if (userExists) {
          socket.emit('error', { message: 'Username already taken in this game' });
          return;
        }

        // Add player to game
        gameSession.players.push({
          socketId: socket.id,
          username,
          score: 0
        });
        gameSession.scores.set(username, 0);
        await gameSession.save();

        // Join socket room
        socket.join(`game-${gameCode}`);
        
        // Notify all players
        io.to(`game-${gameCode}`).emit('player-joined', {
          players: gameSession.players,
          totalPlayers: gameSession.players.length,
          username
        });

        socket.emit('join-success', { gameCode, gameSession });
      } catch (error) {
        socket.emit('error', { message: 'Failed to join game' });
        console.error('Join game error:', error);
      }
    });

    // Host starts the quiz
    socket.on('start-quiz', async (data) => {
      try {
        const { gameCode } = data;
        
        const gameSession = await GameSession.findOne({ gameCode });
        if (!gameSession) {
          socket.emit('error', { message: 'Game not found' });
          return;
        }

        gameSession.status = 'active';
        gameSession.startedAt = new Date();
        gameSession.currentQuestion = 0;
        await gameSession.save();

        const quiz = await Quiz.findById(gameSession.quizId);
        const question = quiz.questions[0];

        io.to(`game-${gameCode}`).emit('quiz-started', {
          question: {
            _id: question._id,
            questionText: question.questionText,
            options: question.options,
            image: question.image,
            questionNumber: 1,
            totalQuestions: quiz.questions.length
          }
        });
      } catch (error) {
        socket.emit('error', { message: 'Failed to start quiz' });
        console.error('Start quiz error:', error);
      }
    });

    // Player submits answer
    socket.on('submit-answer', async (data) => {
      try {
        const { gameCode, username, answer, answeredAtMs } = data;

        const gameSession = await GameSession.findOne({ gameCode });
        if (!gameSession) {
          socket.emit('error', { message: 'Game not found' });
          return;
        }

        const quiz = await Quiz.findById(gameSession.quizId);
        const currentQuestion = quiz.questions[gameSession.currentQuestion];
        const isCorrect = answer === currentQuestion.correctAnswer;

        // Calculate points: base 1000 points, reduce by time
        let points = 0;
        if (isCorrect) {
          const maxResponseTime = 30000; // 30 seconds
          const responseTime = Math.min(answeredAtMs, maxResponseTime);
          points = Math.max(100, 1000 - Math.floor((responseTime / maxResponseTime) * 900));
        }

        // Update score
        gameSession.scores.set(username, (gameSession.scores.get(username) || 0) + points);
        gameSession.answers.set(username, {
          answer,
          answeredAt: new Date()
        });

        await gameSession.save();

        io.to(`game-${gameCode}`).emit('answer-submitted', {
          username,
          isCorrect,
          points,
          correctAnswer: currentQuestion.correctAnswer
        });
      } catch (error) {
        socket.emit('error', { message: 'Failed to submit answer' });
        console.error('Submit answer error:', error);
      }
    });

    // Host moves to next question
    socket.on('next-question', async (data) => {
      try {
        const { gameCode } = data;

        const gameSession = await GameSession.findOne({ gameCode });
        if (!gameSession) {
          socket.emit('error', { message: 'Game not found' });
          return;
        }

        const quiz = await Quiz.findById(gameSession.quizId);

        // Check if there are more questions
        if (gameSession.currentQuestion + 1 >= quiz.questions.length) {
          gameSession.status = 'ended';
          gameSession.endedAt = new Date();
          await gameSession.save();

          // Sort players by score for final leaderboard
          const leaderboard = gameSession.players
            .map(p => ({
              username: p.username,
              score: gameSession.scores.get(p.username) || 0
            }))
            .sort((a, b) => b.score - a.score);

          io.to(`game-${gameCode}`).emit('quiz-ended', { leaderboard });
        } else {
          gameSession.currentQuestion += 1;
          gameSession.answers.clear();
          await gameSession.save();

          const nextQuestion = quiz.questions[gameSession.currentQuestion];

          io.to(`game-${gameCode}`).emit('question-updated', {
            question: {
              _id: nextQuestion._id,
              questionText: nextQuestion.questionText,
              options: nextQuestion.options,
              image: nextQuestion.image,
              questionNumber: gameSession.currentQuestion + 1,
              totalQuestions: quiz.questions.length
            }
          });
        }
      } catch (error) {
        socket.emit('error', { message: 'Failed to move to next question' });
        console.error('Next question error:', error);
      }
    });

    // Get leaderboard
    socket.on('get-leaderboard', async (data) => {
      try {
        const { gameCode } = data;

        const gameSession = await GameSession.findOne({ gameCode });
        if (!gameSession) {
          socket.emit('error', { message: 'Game not found' });
          return;
        }

        const leaderboard = gameSession.players
          .map(p => ({
            username: p.username,
            score: gameSession.scores.get(p.username) || 0
          }))
          .sort((a, b) => b.score - a.score);

        socket.emit('leaderboard-updated', { leaderboard });
      } catch (error) {
        socket.emit('error', { message: 'Failed to fetch leaderboard' });
        console.error('Get leaderboard error:', error);
      }
    });

    // Player leaves game
    socket.on('leave-game', async (data) => {
      try {
        const { gameCode, username } = data;

        const gameSession = await GameSession.findOne({ gameCode });
        if (gameSession) {
          gameSession.players = gameSession.players.filter(p => p.username !== username);
          gameSession.scores.delete(username);
          await gameSession.save();

          socket.leave(`game-${gameCode}`);
          io.to(`game-${gameCode}`).emit('player-left', {
            username,
            remainingPlayers: gameSession.players.length
          });
        }
      } catch (error) {
        console.error('Leave game error:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = initializeGameSocket;
