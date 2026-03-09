const express = require('express');
const { v4: uuidv4 } = require('uuid');
const GameSession = require('../models/GameSession');
const Quiz = require('../models/Quiz');

const router = express.Router();

// Start a new game session
router.post('/start', async (req, res) => {
  try {
    const { quizId, hostId } = req.body;

    if (!quizId) {
      return res.status(400).json({ error: 'quizId is required' });
    }

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    const gameCode = uuidv4().substring(0, 8).toUpperCase();

    const gameSession = new GameSession({
      quizId,
      gameCode,
      hostId: hostId || 'anonymous',
      status: 'waiting'
    });

    await gameSession.save();
    res.status(201).json(gameSession);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to start game',
      message: error.message
    });
  }
});

// Get game session by game code
router.get('/code/:gameCode', async (req, res) => {
  try {
    const gameSession = await GameSession.findOne({ gameCode: req.params.gameCode });

    if (!gameSession) {
      return res.status(404).json({ error: 'Game session not found' });
    }

    res.json(gameSession);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch game session',
      message: error.message
    });
  }
});

// Get game session by ID
router.get('/:id', async (req, res) => {
  try {
    const gameSession = await GameSession.findById(req.params.id).populate('quizId');

    if (!gameSession) {
      return res.status(404).json({ error: 'Game session not found' });
    }

    res.json(gameSession);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch game session',
      message: error.message
    });
  }
});

// End game session
router.post('/:id/end', async (req, res) => {
  try {
    const gameSession = await GameSession.findByIdAndUpdate(
      req.params.id,
      {
        status: 'ended',
        endedAt: new Date()
      },
      { new: true }
    );

    if (!gameSession) {
      return res.status(404).json({ error: 'Game session not found' });
    }

    res.json(gameSession);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to end game',
      message: error.message
    });
  }
});

module.exports = router;
