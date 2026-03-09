import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import QuizDashboard from './pages/QuizDashboard';
import QuizBuilder from './pages/QuizBuilder';
import JoinGame from './pages/JoinGame';
import GameLobby from './pages/GameLobby';
import QuizPlay from './pages/QuizPlay';
import LeaderboardPage from './pages/LeaderboardPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<QuizDashboard />} />
          <Route path="/create-quiz" element={<QuizBuilder />} />
          <Route path="/edit-quiz/:id" element={<QuizBuilder />} />
          <Route path="/join" element={<JoinGame />} />
          <Route path="/lobby/:gameCode" element={<GameLobby />} />
          <Route path="/play/:gameCode" element={<QuizPlay />} />
          <Route path="/leaderboard/:gameCode" element={<LeaderboardPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
