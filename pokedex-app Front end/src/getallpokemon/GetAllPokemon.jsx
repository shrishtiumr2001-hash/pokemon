import React, { useEffect, useState } from 'react';
import {
  Grid, Card, CardContent, Typography, CircularProgress, Box, IconButton, Menu,
  MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import { useSelector, useDispatch } from 'react-redux';
import { fetchPokemons, deletePokemon, updatePokemon, clearMessage } from '../redux/pokemonSlice';

const GetAllPokemon = ({ refresh, onEdit }) => {
  const dispatch = useDispatch();
  const { list, loading, message } = useSelector((state) => state.pokemon);

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    breed: '',
    description: ''
  });

  useEffect(() => {
    dispatch(fetchPokemons());
  }, [dispatch, refresh]);

  // Message timeout
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        dispatch(clearMessage());
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch]);

  const handleMenuOpen = (event, pokemon) => {
    setAnchorEl(event.currentTarget);
    setSelectedPokemon(pokemon);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEditOpen = () => {
    if (!selectedPokemon) return;
    setEditForm({
      name: selectedPokemon.name,
      breed: selectedPokemon.breed,
      description: selectedPokemon.description,
    });
    setEditDialogOpen(true);
    handleMenuClose();
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditSave = () => {
    dispatch(updatePokemon({ id: selectedPokemon._id, formData: editForm }));
    setEditDialogOpen(false);
    setSelectedPokemon(null);
  };

  const handleDeleteOpen = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const handleDeleteConfirm = () => {
    dispatch(deletePokemon(selectedPokemon._id));
    setDeleteDialogOpen(false);
    setSelectedPokemon(null);
  };

  if (loading) {
    return (
      <Box textAlign="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      {message && (
        <Box mb={2} textAlign="center">
          <Typography color={message.includes('Failed') ? 'error' : 'green'}>{message}</Typography>
        </Box>
      )}

      <Grid container spacing={2}>
        {list.map((poke) => (
          <Grid item xs={12} sm={6} md={4} key={poke._id}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6">{poke.name}</Typography>
                  <IconButton onClick={(e) => handleMenuOpen(e, poke)}>
                    <MoreVertIcon />
                  </IconButton>
                </Box>
                <Typography variant="subtitle1">Breed: {poke.breed}</Typography>
                <Typography variant="body2">{poke.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 3-dot menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={handleEditOpen}>Edit</MenuItem>
        <MenuItem onClick={handleDeleteOpen}>Delete</MenuItem>
      </Menu>

      {/* Delete Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete <strong>{selectedPokemon?.name}</strong>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleDeleteConfirm}>
            Yes, Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Pokémon</DialogTitle>
        <DialogContent dividers>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={editForm.name}
            onChange={handleEditChange}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Breed"
            name="breed"
            value={editForm.breed}
            onChange={handleEditChange}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Description"
            name="description"
            multiline
            rows={3}
            value={editForm.description}
            onChange={handleEditChange}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleEditSave}>Update</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default GetAllPokemon;
