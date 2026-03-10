import React, { useState } from 'react';
import { Box, TextField, Button, MenuItem, Paper, Stack } from '@mui/material';
import { useDispatch } from 'react-redux';
import { addHabit } from '../features/habits/habitSlice';

const categories = ['Saúde', 'Estudo', 'Lazer', 'Trabalho', 'Outros'];

export const HabitForm = () => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Saúde');
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch(addHabit({ name, category }));
      setName('');
    }
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack direction="row" spacing={2}>
          <TextField fullWidth label="Novo Hábito" value={name} onChange={e => setName(e.target.value)} required />
          <TextField select label="Categoria" value={category} onChange={e => setCategory(e.target.value)} sx={{ minWidth: 150 }}>
            {categories.map(cat => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
          </TextField>
          <Button type="submit" variant="contained">Add</Button>
        </Stack>
      </Box>
    </Paper>
  );
};