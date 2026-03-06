import { io } from 'socket.io-client';

let socket = null;

export function connectSocket(userId) {
  socket = io(import.meta.env.VITE_WS_URL || 'http://localhost:3001');
  socket.emit('join', userId);
  return socket;
}

export function getSocket() { return socket; }

export function disconnectSocket() {
  if (socket) { socket.disconnect(); socket = null; }
}
