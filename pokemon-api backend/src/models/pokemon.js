import mongoose from 'mongoose';

const pokemonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  breed: {
    type: String,
    required: false,
    trim: true,
  },
  description: {
    type: String,
    required: false,
  },
}, { timestamps: true });

const Pokemon = mongoose.model('Pokemon', pokemonSchema);

export default Pokemon;
