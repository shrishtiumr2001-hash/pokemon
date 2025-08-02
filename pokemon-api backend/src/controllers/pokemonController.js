import Pokemon from '../models/pokemon.js';

// Create a new Pokémon
export const createPokemon = async (req, res) => {
  try {
    const newPokemon = new Pokemon(req.body);
    const saved = await newPokemon.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all Pokémon
export const getAllPokemon = async (req, res) => {
  try {
    const all = await Pokemon.find();
    res.status(200).json(all);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Pokémon
export const updatePokemon = async (req, res) => {
  try {
    const updated = await Pokemon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete Pokémon
export const deletePokemon = async (req, res) => {
  try {
    const deleted = await Pokemon.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
