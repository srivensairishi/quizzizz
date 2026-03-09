const express = require('express');
const mongoose = require('mongoose');
const Quiz = require('../models/Quiz');

const router = express.Router();

// Create a new quiz
router.post('/', async (req, res) => {
  try {
    const { title, description, questions } = req.body;

    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({
        error: 'Title and questions are required'
      });
    }

    const formattedQuestions = questions.map(q => ({
      _id: new mongoose.Types.ObjectId(),
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      image: q.image || null
    }));

    const quiz = new Quiz({
      title,
      description: description || '',
      questions: formattedQuestions
    });

    await quiz.save();
    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to create quiz',
      message: error.message
    });
  }
});

// Get all quizzes
router.get('/', async (req, res) => {
  try {
    const quizzes = await Quiz.find().select('-questions').sort({ createdAt: -1 });
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch quizzes',
      message: error.message
    });
  }
});

// Get a single quiz by ID
router.get('/:id', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    res.json(quiz);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch quiz',
      message: error.message
    });
  }
});

// Update a quiz
router.put('/:id', async (req, res) => {
  try {
    const { title, description, questions } = req.body;
    const updateData = {};

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (questions !== undefined) {
      updateData.questions = questions.map(q => ({
        _id: q._id || new mongoose.Types.ObjectId(),
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        image: q.image || null
      }));
    }
    updateData.updatedAt = new Date();

    const quiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    res.json(quiz);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to update quiz',
      message: error.message
    });
  }
});

// Delete a quiz
router.delete('/:id', async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndDelete(req.params.id);

    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    res.json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to delete quiz',
      message: error.message
    });
  }
});

module.exports = router;
