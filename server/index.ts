
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*", // In production, specify mobile app origin
    methods: ["GET", "POST", "PATCH"]
  }
});

app.use(cors());
app.use(express.json());

// Real-time Event Handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('join:project', (projectId) => {
    socket.join(`project_${projectId}`);
    console.log(`Socket ${socket.id} joined project_${projectId}`);
  });

  socket.on('task:moved', (payload) => {
    const { projectId, taskId, newStatus, userId } = payload;
    // Broadcast to everyone else in the project room
    socket.to(`project_${projectId}`).emit('task:updated', {
      taskId,
      newStatus,
      movedBy: userId
    });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`OffBit Real-Time Server running on port ${PORT}`);
});
