import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Box, Typography,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { addPokemon, updatePokemon, clearMessage } from '../redux/pokemonSlice';

const AddPokemon = ({ open, handleClose, onSuccess, isEdit = false, existingData = {} }) => {
  const dispatch = useDispatch();
  const message = useSelector((state) => state.pokemon.message);

  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    description: ''
  });

  // Only populate form when dialog opens
  useEffect(() => {
    if (open) {
      if (isEdit && existingData?._id) {
        setFormData({
          name: existingData.name || '',
          breed: existingData.breed || '',
          description: existingData.description || ''
        });
      } else {
        setFormData({ name: '', breed: '', description: '' });
      }
      dispatch(clearMessage());
    }
  // ✅ Only depend on the ID (not full object) to avoid re-triggering unnecessarily
  }, [open, isEdit, existingData?._id, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (isEdit) {
      dispatch(updatePokemon({ id: existingData._id, formData }));
    } else {
      dispatch(addPokemon(formData));
    }
  };

  // Success listener
  useEffect(() => {
    if (message && !message.toLowerCase().includes('failed')) {
      setTimeout(() => {
        dispatch(clearMessage());
        onSuccess();
      }, 800);
    }
  }, [message, onSuccess, dispatch]);

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>{isEdit ? 'Edit Pokémon' : 'Add New Pokémon'}</DialogTitle>
      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2} mt={1}>
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Breed"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            fullWidth
            multiline
            rows={3}
          />
          {message && (
            <Typography
              variant="body2"
              color={message.toLowerCase().includes('failed') ? 'error' : 'green'}
            >
              {message}
            </Typography>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {isEdit ? 'Update' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddPokemon;
