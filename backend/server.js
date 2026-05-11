import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const DEFAULT_PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test GET /
app.get('/', (req, res) => {
  res.send('Backend UBCI opérationnel');
});

// Routes
app.use('/api/auth', authRoutes);

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB Connected');

  // Écoute du port (avec fallback si occupé)
  const server = app.listen(DEFAULT_PORT, () => {
    console.log(`Backend running on http://192.168.1.13:${DEFAULT_PORT}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      const fallbackPort = Number(DEFAULT_PORT) + 1;
      app.listen(fallbackPort, () => {
        console.log(`Port ${DEFAULT_PORT} occupé. Repli sur http://192.168.1.13:${fallbackPort}`);
      });
    } else {
      console.error('Server error:', err);
    }
  });
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
});
