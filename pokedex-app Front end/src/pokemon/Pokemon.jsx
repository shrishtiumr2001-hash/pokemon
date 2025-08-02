import React, { useState } from 'react';
import { Button, Box, Typography } from '@mui/material';
import AddPokemon from '../addpokemon/AddPokemon';
import GetAllPokemon from '../getallpokemon/GetAllPokemon';

const PokemonPage = () => {
  const [open, setOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
    setIsEdit(false);
    setSelectedPokemon(null);
    setRefresh(prev => !prev); // trigger reload
  };

  const handleEdit = (pokemon) => {
    setIsEdit(true);
    setSelectedPokemon(pokemon);
    setOpen(true);
  };

  return (
    <Box p={3} textAlign="center">
      <Typography variant="h4" gutterBottom>Pokemon</Typography>
      <Button variant="contained" onClick={() => { setOpen(true); setIsEdit(false); }}>
        Add Pokémon
      </Button>

      {/* Add/Edit Modal */}
      <AddPokemon
        open={open}
        handleClose={() => setOpen(false)}
        onSuccess={handleSuccess}
        isEdit={isEdit}
        existingData={selectedPokemon}
      />

      {/* Pokémon List */}
      <GetAllPokemon refresh={refresh} onEdit={handleEdit} />
    </Box>
  );
};

export default PokemonPage;
