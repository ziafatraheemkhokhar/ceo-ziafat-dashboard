import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import { dashboardRouter } from './routes/dashboard';
import { projectsRouter } from './routes/projects';
import { departmentsRouter } from './routes/departments';
import { metricsRouter } from './routes/metrics';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/dashboard', dashboardRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/departments', departmentsRouter);
app.use('/api/metrics', metricsRouter);

// Socket.io connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Send real-time updates
  const interval = setInterval(() => {
    socket.emit('metrics-update', {
      timestamp: new Date(),
      revenue: Math.random() * 1000000 + 5000000,
      activeProjects: Math.floor(Math.random() * 20) + 30,
      teamProductivity: Math.random() * 0.3 + 0.7,
      clientSatisfaction: Math.random() * 0.2 + 0.8
    });
  }, 5000);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    clearInterval(interval);
  });
});

const PORT = process.env.PORT || 5001;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});