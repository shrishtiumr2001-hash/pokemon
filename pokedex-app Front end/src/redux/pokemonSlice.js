import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Thunks for async API calls

export const fetchPokemons = createAsyncThunk('pokemon/fetchAll', async () => {
  const response = await axios.get('http://localhost:5000/api/pokemon/');
  return response.data;
});

export const addPokemon = createAsyncThunk('pokemon/add', async (formData) => {
  const response = await axios.post('http://localhost:5000/api/pokemon/create', formData);
  return response.data;
});

export const updatePokemon = createAsyncThunk('pokemon/update', async ({ id, formData }) => {
  await axios.patch(`http://localhost:5000/api/pokemon/${id}`, formData);
  return { id, ...formData };
});

export const deletePokemon = createAsyncThunk('pokemon/delete', async (id) => {
  await axios.delete(`http://localhost:5000/api/pokemon/${id}`);
  return id;
});

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState: {
    list: [],
    loading: false,
    message: '',
  },
  reducers: {
    clearMessage(state) {
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchPokemons.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPokemons.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
        state.message = '';
      })
      .addCase(fetchPokemons.rejected, (state) => {
        state.loading = false;
        state.message = 'Failed to fetch Pokémon.';
      })

      // Add new
      .addCase(addPokemon.fulfilled, (state) => {
        state.message = 'Pokémon added successfully.';
      })
      .addCase(addPokemon.rejected, (state) => {
        state.message = 'Failed to add Pokémon.';
      })

      // Update
      .addCase(updatePokemon.fulfilled, (state) => {
        state.message = 'Pokémon updated successfully.';
      })
      .addCase(updatePokemon.rejected, (state) => {
        state.message = 'Failed to update Pokémon.';
      })

      // Delete
      .addCase(deletePokemon.fulfilled, (state) => {
        state.message = 'Pokémon deleted successfully.';
      })
      .addCase(deletePokemon.rejected, (state) => {
        state.message = 'Failed to delete Pokémon.';
      });
  },
});

export const { clearMessage } = pokemonSlice.actions;
export default pokemonSlice.reducer;
