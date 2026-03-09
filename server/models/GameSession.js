const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  socketId: String,
  username: String,
  score: {
    type: Number,
    default: 0
  },
  joinedAt: {
    type: Date,
    default: Date.now
  }
});

const gameSessionSchema = new mongoose.Schema({
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true
  },
  gameCode: {
    type: String,
    unique: true,
    required: true
  },
  hostId: String,
  players: [playerSchema],
  scores: {
    type: Map,
    of: Number,
    default: new Map()
  },
  currentQuestion: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['waiting', 'active', 'paused', 'ended'],
    default: 'waiting'
  },
  answers: {
    type: Map,
    of: {
      answer: Number,
      answeredAt: Date
    },
    default: new Map()
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  startedAt: Date,
  endedAt: Date
});

module.exports = mongoose.model('GameSession', gameSessionSchema);
