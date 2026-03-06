require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.FRONTEND_URL || 'http://localhost:5173', methods: ['GET','POST'] }
});

// Database
connectDB();

// Middleware
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
app.use('/uploads', express.static(process.env.UPLOAD_PATH || 'uploads'));

// Routes
app.use('/api/auth',    require('./routes/auth'));
app.use('/api/assets',  require('./routes/assets'));
app.use('/api/issues',  require('./routes/issues'));
app.use('/api/alerts',  require('./routes/alerts'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/ai',      require('./routes/ai'));

// Health check
app.get('/api/health', (_, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// WebSocket
io.on('connection', socket => {
  console.log(`Client connected: ${socket.id}`);
  socket.on('join', userId => { socket.join(userId); console.log(`User ${userId} joined`); });
  socket.on('disconnect', () => console.log(`Client disconnected: ${socket.id}`));
});
global.io = io;

// Error handler
app.use(require('./middleware/errorHandler'));

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log(`InfraWatch API running on port ${PORT}`));
