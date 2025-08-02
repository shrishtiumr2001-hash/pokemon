import express from 'express';
import {
  createPokemon,
  getAllPokemon,
  updatePokemon,
  deletePokemon,
} from '../controllers/pokemonController.js';

const router = express.Router();
router.get('/', getAllPokemon); 
router.post('/create', createPokemon);         // Create Pokémon
router.patch('/:id', updatePokemon);       // Edit Pokémon
router.delete('/:id', deletePokemon);    // Delete Pokémon

export default router;
