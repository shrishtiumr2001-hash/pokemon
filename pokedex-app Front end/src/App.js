import React, { useState } from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import AddPokemon from './addpokemon/AddPokemon';
import GetAllPokemon from './getallpokemon/GetAllPokemon';
import { ToastContainer } from 'react-toastify';

function App() {
  const [openModal, setOpenModal] = useState(false);
  const [refresh, setRefresh] = useState(false); // 🔁 trigger list refresh

  const handleSuccess = () => {
    setOpenModal(false);
    setRefresh(prev => !prev); // toggle to reload list
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Typography variant="h4" gutterBottom>
            Pokemon
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpenModal(true)}
          >
            Add New Pokémon
          </Button>
        </Box>

        {/* Modal */}
        <AddPokemon
          open={openModal}
          handleClose={() => setOpenModal(false)}
          onSuccess={handleSuccess} // 🔁 callback on success
        />

        {/* Pokémon list */}
        <Box mt={4}>
          <GetAllPokemon refresh={refresh} />
        </Box>
      </Container>
    </>
  );
}

export default App;
