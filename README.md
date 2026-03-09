# Quizzizz - Interactive Quiz Platform

A production-ready animated quiz platform built with the MERN stack (MongoDB, Express, React, Node.js) featuring real-time gameplay with Socket.io and beautiful animations with Framer Motion.

## Features

✨ **Quiz Creation System** - Create quizzes with multiple questions and options
🎮 **Live Quiz Games** - Host live quizzes and invite players with unique game codes
⚡ **Real-Time Gameplay** - Instant answer submission and leaderboard updates
🏆 **Leaderboard System** - Real-time scoring with automatic ranking
🎨 **Beautiful UI** - Colorful, child-friendly interface with smooth animations
💾 **Data Persistence** - All quizzes saved to MongoDB for reuse
🎭 **Animated Feedback** - Confetti celebrations and smooth transitions

## Tech Stack

- **Frontend**: React 18, Tailwind CSS, Framer Motion, Socket.io Client
- **Backend**: Node.js, Express.js, Socket.io
- **Database**: MongoDB
- **Real-time**: Socket.io for WebSocket communication
- **Animations**: Framer Motion for smooth UI animations
- **Package Manager**: npm

## Project Structure

```
quizzizz/
├── client/                    # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── OptionCard.jsx
│   │   │   ├── QuizCard.jsx
│   │   │   ├── Timer.jsx
│   │   │   └── Leaderboard.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── QuizDashboard.jsx
│   │   │   ├── QuizBuilder.jsx
│   │   │   ├── JoinGame.jsx
│   │   │   ├── GameLobby.jsx
│   │   │   ├── QuizPlay.jsx
│   │   │   └── LeaderboardPage.jsx
│   │   ├── utils/            # Utility functions
│   │   │   ├── api.js        # API client
│   │   │   └── socket.js     # Socket.io client
│   │   ├── App.jsx           # Main app with routing
│   │   ├── index.jsx         # React entry point
│   │   └── index.css         # Global styles
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                    # Express backend
│   ├── models/               # MongoDB schemas
│   │   ├── User.js
│   │   ├── Quiz.js
│   │   └── GameSession.js
│   ├── routes/               # API routes
│   │   ├── quizzes.js        # Quiz CRUD operations
│   │   └── games.js          # Game session management
│   ├── sockets/              # Socket.io handlers
│   │   └── gameSocket.js     # Real-time game events
│   ├── index.js              # Server entry point
│   ├── package.json
│   └── .env.example
├── package.json              # Root package with scripts
└── README.md
```

## Prerequisites

- **Node.js** v14+ and npm v6+
- **MongoDB** v4.4+ (local or MongoDB Atlas cloud)
- **Git**

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd quizzizz
```

### 2. Install Dependencies

Install all dependencies for both client and server:

```bash
npm run install-all
```

This runs:
- `npm install` in root (installs concurrently)
- `npm install` in server/
- `npm install` in client/

### 3. Setup MongoDB

#### Option A: Local MongoDB
```bash
# Make sure MongoDB is running
mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string

### 4. Configure Environment Variables

#### Server Configuration

Create a `.env` file in the `server/` directory:

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/quizzizz
# Or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/quizzizz?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 5. Run the Application

From the root directory, start both client and server:

```bash
npm run dev
```

This will:
- Start the Express server on `http://localhost:5000`
- Start the React development server on `http://localhost:3000`
- Both will run concurrently

**Note**: The first start may take a minute or two as dependencies are being loaded.

### Individual Commands

If you prefer to run them separately:

```bash
# Terminal 1 - Start server
npm run server
# or
cd server && npm start

# Terminal 2 - Start client
npm run client
# or
cd client && npm start
```

## Usage Guide

### Creating a Quiz (Host)

1. Navigate to the Landing Page
2. Click "Create Quiz" button
3. Enter quiz title and description
4. Click "+ Add Question" to add questions
5. Enter question text, add 4 options, select correct answer
6. Click "Save Quiz"

### Hosting a Live Game

1. Go to "My Quizzes" dashboard
2. Click "Start Game" on any quiz
3. Share the game code with players
4. Wait for players to join in the lobby
5. Click "Start Quiz" to begin

### Joining a Game (Player)

1. Click "Join Game" on landing page
2. Enter the game code and your username
3. Wait in the lobby for the host to start
4. Answer questions as they appear
5. Check your ranking on the final leaderboard

## API Endpoints

### Quiz APIs

```
POST   /api/quizzes              - Create a new quiz
GET    /api/quizzes              - Get all quizzes
GET    /api/quizzes/:id          - Get a specific quiz
PUT    /api/quizzes/:id          - Update a quiz
DELETE /api/quizzes/:id          - Delete a quiz
```

### Game APIs

```
POST   /api/games/start          - Start a new game session
GET    /api/games/code/:gameCode - Get game by code
GET    /api/games/:id            - Get game by ID
POST   /api/games/:id/end        - End a game session
```

## Socket.io Events

### Client → Server Events

```javascript
// Join a game
socket.emit('join-game', { gameCode, username })

// Start the quiz (host only)
socket.emit('start-quiz', { gameCode })

// Submit an answer
socket.emit('submit-answer', {
  gameCode,
  username,
  answer: 0,  // option index
  answeredAtMs: 5000  // time taken in ms
})

// Move to next question (host only)
socket.emit('next-question', { gameCode })

// Get current leaderboard
socket.emit('get-leaderboard', { gameCode })

// Leave the game
socket.emit('leave-game', { gameCode, username })
```

### Server → Client Events

```javascript
// Successful join
socket.on('join-success', (data) => {})

// New player joined
socket.on('player-joined', (data) => {
  // data.players, data.totalPlayers, data.username
})

// Quiz started
socket.on('quiz-started', (data) => {
  // data.question contains: questionText, options, image, etc.
})

// Answer submitted
socket.on('answer-submitted', (data) => {
  // data: { username, isCorrect, points, correctAnswer }
})

// Next question
socket.on('question-updated', (data) => {
  // data.question with new question
})

// Quiz ended
socket.on('quiz-ended', (data) => {
  // data.leaderboard with final rankings
})

// Leaderboard updated
socket.on('leaderboard-updated', (data) => {
  // data.leaderboard
})

// Player left
socket.on('player-left', (data) => {
  // data: { username, remainingPlayers }
})

// Error event
socket.on('error', (data) => {
  // data.message
})
```

## MongoDB Schemas

### User Schema
```javascript
{
  _id: ObjectId,
  username: String,
  createdAt: Date
}
```

### Quiz Schema
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  questions: [
    {
      _id: ObjectId,
      questionText: String,
      options: [String, String, String, String],
      correctAnswer: Number (0-3),
      image: String (URL)
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### GameSession Schema
```javascript
{
  _id: ObjectId,
  quizId: ObjectId (ref: Quiz),
  gameCode: String (unique),
  hostId: String,
  players: [
    {
      socketId: String,
      username: String,
      score: Number,
      joinedAt: Date
    }
  ],
  scores: Map<String, Number>,
  currentQuestion: Number,
  status: String (waiting|active|paused|ended),
  answers: Map<String, { answer: Number, answeredAt: Date }>,
  createdAt: Date,
  startedAt: Date,
  endedAt: Date
}
```

## Scoring System

Players earn points based on:
- **Correct Answer**: Base 1000 points
- **Response Time**: Points decrease based on how long it took to answer
- **Formula**: `points = max(100, 1000 - (responseTime / maxResponseTime * 900))`
- **Max Response Time**: 30 seconds
- **Minimum Points**: 100 (for slow correct answers)

## Features in Detail

### Real-Time Updates
- All players see questions simultaneously
- Instant feedback on correct/incorrect answers
- Live leaderboard updates
- Automatic progression to next question

### Animations & Effects
- Smooth page transitions
- Question reveal animations
- Answer selection feedback
- Confetti celebration on winning
- Timer countdown animation with color changes

### Child-Friendly Design
- Bright, colorful interface
- Large, easy-to-tap buttons
- Playful emoji elements
- Clear visual feedback
- Mobile-responsive design

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running or update `MONGO_URI` in `.env`

### Socket.io Connection Issues
```
Socket error: net::ERR_FAILED
```
**Solution**: Ensure server is running on port 5000 and CORS is properly configured

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change PORT in `.env` or kill the process using that port

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## Performance Optimizations

- Component lazy loading with React.lazy()
- Framer Motion optimizations for smooth 60fps animations
- Debounced API calls
- Socket.io message optimization
- CSS class optimization with Tailwind

## Security Considerations

- Input validation on server-side
- SQL injection prevention (using MongoDB)
- CORS enabled for specific origins
- Socket.io rooms for game isolation
- Username validation to prevent duplicates

## Future Enhancements

- [ ] User authentication and accounts
- [ ] Quiz categories and search
- [ ] Team mode / squad battles
- [ ] Timed tournaments
- [ ] Quiz analytics and reporting
- [ ] Question difficulty levels
- [ ] Hint system
- [ ] Image/audio questions
- [ ] Question bank import/export
- [ ] Daily challenges
- [ ] Social features (friends, followers)

## Deployment

### Deploying to Vercel (Frontend)
```bash
cd client
vercel
```

### Deploying to Heroku (Backend)
```bash
cd server
heroku create quizzizz-server
git push heroku main
```

### Environment Variables for Production
Update your hosting platform with:
- `MONGO_URI` (MongoDB Atlas)
- `NODE_ENV=production`
- `PORT` (set by platform)

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
1. Check the Troubleshooting section
2. Review existing GitHub issues
3. Create a new issue with detailed information

## Credits

Built with ❤️ using MERN Stack and modern web technologies.
