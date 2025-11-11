const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const shortid = require('shortid');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Home page
app.get('/', (req, res) => {
  res.render('home');
});

// Login Page
app.get('/login', function(req, res) {
  res.render('login');
});

// KeepNotes Page
app.get('/keepnotes', function(req, res) {
  res.render('keepnotes');
});

// Create new room -> redirect to a unique room
app.get('/new', (req, res) => {
  const id = Math.floor(100000 + Math.random() * 900000).toString();
  res.redirect(`/room/${id}`);
});

// Join Room -> render connect.ejs
app.get('/connect', (req, res) => {
  res.render('connect'); // renders connect.ejs
});

// Room view
app.get('/room/:id', (req, res) => {
  res.render('room', { roomId: req.params.id });
});

// Socket.io events
io.on('connection', socket => {
  socket.on('join-room', roomId => {
    socket.join(roomId);
  });

  socket.on('text-change', (roomId, data) => {
    socket.to(roomId).emit('text-update', data);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 ClipBoard running at http://localhost:${PORT}`);
});
