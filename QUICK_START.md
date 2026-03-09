# Quizzizz - Quick Start Guide

Get the application running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (need v14+)
node --version

# Check npm version (need v6+)
npm --version

# Make sure MongoDB is installed or MongoDB Atlas account ready
```

## 🚀 Quick Start (5 minutes)

### Step 1: Clone & Install Dependencies
```bash
# Install all dependencies
npm run install-all
```

### Step 2: Setup MongoDB
Choose one option:

**Option A: Local MongoDB** (Already have it installed?)
```bash
# Make sure MongoDB is running
mongod

# Default connection string in .env:
MONGO_URI=mongodb://localhost:27017/quizzizz
```

**Option B: MongoDB Atlas** (No local MongoDB?)
1. Go to https://mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a cluster
4. Get connection string
5. Create `server/.env` with:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/quizzizz?retryWrites=true&w=majority
```

### Step 3: Configure Environment
```bash
cd server
cp .env.example .env

# Edit .env if using MongoDB Atlas
# Otherwise, default settings work with local MongoDB
```

### Step 4: Start the Application
```bash
# From project root
npm run dev
```

That's it! The app will start on `http://localhost:3000`

---

## 🎮 First Test Drive

### Create a Quiz (Host)
1. Open http://localhost:3000
2. Click "Create Quiz"
3. Add title: "My First Quiz"
4. Click "Add Question"
5. Enter: "What is 2 + 2?"
6. Add options: "3", "4", "5", "6"
7. Select "4" as correct answer
8. Click "Save Quiz"

### Host a Game
1. Go to "My Quizzes"
2. Click "Start Game" on your quiz
3. Copy the game code shown

### Join as Player (in another browser/window)
1. Open http://localhost:3000 in incognito mode
2. Click "Join Game"
3. Paste the game code
4. Enter username: "Player1"
5. Click "Join Game"

### Play the Quiz
1. In host window, click "Start Quiz"
2. In player window, answer the question
3. See results and final leaderboard

---

## 📋 Verification Checklist

After starting, verify:
- [ ] Backend running on http://localhost:5000 (check logs)
- [ ] Frontend running on http://localhost:3000
- [ ] Can create a quiz
- [ ] Can start a game and get a code
- [ ] Can join game with another player
- [ ] Can answer questions in real-time
- [ ] Leaderboard shows after quiz ends

---

## 🔧 Useful Commands

```bash
# Install all dependencies
npm run install-all

# Start both client and server
npm run dev

# Start only server
npm run server

# Start only client
npm run client

# Build for production
cd client && npm run build

# Run tests
cd client && npm test
```

---

## 🆘 Common Issues

### MongoDB Connection Failed
```
Error: connect ECONNREFUSED
```
→ Start MongoDB or update MONGO_URI in server/.env

### Port 3000/5000 Already in Use
```
Port 3000 is already in use
```
→ Change PORT in server/.env or kill existing process

### Socket.io Connection Issues
```
Cannot get socket connection
```
→ Ensure server is running on port 5000
→ Check browser console for errors

---

## 📱 Access Points

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Main application |
| Backend API | http://localhost:5000 | REST endpoints |
| API Health | http://localhost:5000/api/health | Check server status |

---

## 🎯 Next Steps

- Read full documentation in [README.md](README.md)
- Explore the codebase structure
- Customize colors and branding
- Deploy to production
- Add more features

---

## 💡 Tips

- Use browser DevTools to inspect network requests
- Check server logs for Socket.io events
- Test on mobile devices using your computer's IP
- Use MongoDB Compass to visualize your data

---

**Questions? See the detailed README.md for more information!**
