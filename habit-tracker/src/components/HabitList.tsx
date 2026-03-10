import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../app/store';
import { List, ListItem, ListItemText, Checkbox, IconButton, Button, Box, MenuItem, TextField, Stack } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { toggleHabit, deleteHabit, setFilter, clearCompleted } from '../features/habits/habitSlice';

export const HabitList = () => {
  const dispatch = useDispatch();
  const { habits, filterCategory } = useSelector((state: RootState) => state.habits);

  const filteredHabits = filterCategory === 'Todos' 
    ? habits 
    : habits.filter(h => h.category === filterCategory);

  return (
    <Box>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField select size="small" label="Filtrar" value={filterCategory} onChange={e => dispatch(setFilter(e.target.value))} sx={{ minWidth: 150 }}>
          {['Todos', 'Saúde', 'Estudo', 'Lazer', 'Trabalho', 'Outros'].map(cat => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
        </TextField>
        <Button color="warning" onClick={() => dispatch(clearCompleted())}>Limpar Concluídos</Button>
      </Stack>
      <List>
        {filteredHabits.map(habit => (
          <ListItem key={habit.id} sx={{ bgcolor: 'background.paper', mb: 1, borderRadius: 1 }}
            secondaryAction={
              <IconButton onClick={() => dispatch(deleteHabit(habit.id))}><DeleteIcon color="error"/></IconButton>
            }>
            <Checkbox checked={habit.completed} onChange={() => dispatch(toggleHabit(habit.id))} />
            <ListItemText 
              primary={habit.name} 
              secondary={habit.category} 
              sx={{ textDecoration: habit.completed ? 'line-through' : 'none' }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};