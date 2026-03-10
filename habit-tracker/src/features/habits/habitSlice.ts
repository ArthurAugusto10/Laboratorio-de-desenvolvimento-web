import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Habit {
  id: string;
  name: string;
  category: string;
  completed: boolean;
}

interface HabitState {
  habits: Habit[];
  filterCategory: string;
}

const initialState: HabitState = {
  habits: [],
  filterCategory: 'Todos',
};

export const habitSlice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<{ name: string; category: string }>) => {
      state.habits.push({
        id: crypto.randomUUID(),
        name: action.payload.name,
        category: action.payload.category,
        completed: false,
      });
    },
    toggleHabit: (state, action: PayloadAction<string>) => {
      const habit = state.habits.find(h => h.id === action.payload);
      if (habit) habit.completed = !habit.completed;
    },
    deleteHabit: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.filter(h => h.id !== action.payload);
    },
    editHabit: (state, action: PayloadAction<Habit>) => {
      const index = state.habits.findIndex(h => h.id === action.payload.id);
      if (index !== -1) state.habits[index] = action.payload;
    },
    clearCompleted: (state) => {
      state.habits = state.habits.filter(h => !h.completed);
    },
    setFilter: (state, action: PayloadAction<string>) => {
      state.filterCategory = action.payload;
    },
  },
});

export const { addHabit, toggleHabit, deleteHabit, editHabit, clearCompleted, setFilter } = habitSlice.actions;
export default habitSlice.reducer;