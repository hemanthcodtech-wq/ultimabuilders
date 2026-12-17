
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import franchiseRoutes from './routes/franchise.js';
import builderRoutes from './routes/builder.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;
const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'https://ultimabuilders.vercel.app',
  'https://www.ultimabuilders.in',
  'https://ultimabuilders.in',
  process.env.CLIENT_URL,
].filter(Boolean);

export const io = new Server(server, {
  cors: { origin: ALLOWED_ORIGINS, credentials: true },
});

io.on('connection', (socket) => {
  socket.on('join:role', (role) => {
    if (role) socket.join(role);
  });
});

// Broadcast data updates on any API mutation so connected panels refresh immediately
app.use((req, res, next) => {
  if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(req.method)) {
    res.on('finish', () => {
      if (res.statusCode < 400) {
        io.emit('data:updated', { path: req.originalUrl, at: Date.now() });
      }
    });
  }
  next();
});

app.use(helmet());
app.use(
  cors({
    origin: ALLOWED_ORIGINS,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

app.get('/', (_req, res) => {
  res.json({ status: 'ok', service: 'ULTIMA BUILDERS API' });
});

app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/franchise', franchiseRoutes);
app.use('/api/builder', builderRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

if (!process.env.VERCEL) {
  server.listen(PORT, () => {
    console.log(`ULTIMA BUILDERS server running on port ${PORT}`);
  });
}

export default app;
