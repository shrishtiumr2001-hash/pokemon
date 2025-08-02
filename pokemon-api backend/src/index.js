import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import pokemonRoutes from './routes/pokemonRoutes.js';
import cors from 'cors'
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
// Middleware to parse JSON
app.use(cors());
app.use(express.json());
app.use('/api/pokemon', pokemonRoutes);
// Connect to MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connected');
  // Start server after DB is connected
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
})
.catch((err) => {
  console.error('❌ MongoDB connection failed:', err.message);
});
