/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react';
import { Container, Typography, CssBaseline, ThemeProvider, createTheme, Box, Stack } from '@mui/material';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { HabitForm } from './components/HabitForm';
import { HabitList } from './components/HabitList';


import cyberpunkBackground from './assets/background.png';


import './App.css';


const cyberpunkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00fbff' }, 
    secondary: { main: '#ff00ff' }, 
    background: {
      default: '#050a10', 
      paper: '#0d121b', 
    },
    text: {
      primary: '#e0e0e0', 
    },
  },
  typography: {
    fontFamily: '"Orbitron", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          border: '1px solid #ff00ff22', 
          boxShadow: '0 0 10px rgba(255, 0, 255, 0.1)', 
        },
      },
    },
  },
});

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={cyberpunkTheme}>
        <CssBaseline />
        {/* Container Principal que ocupa a tela toda com a imagem de fundo */}
        <Box
          sx={{
            minHeight: '100vh',
            width: '100vw',
            display: 'flex',
            alignItems: 'center', 
            justifyContent: 'center', 
            backgroundImage: `url(${cyberpunkBackground})`, 
            backgroundSize: 'cover', 
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat', 
            p: 2, 
            position: 'relative', 
          }}
        >
          {/* Camada de Sobreposição (Overlay) - Escurece a imagem e adiciona o grid sutil */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(5, 10, 16, 0.85)', 
              backgroundImage: 
                'linear-gradient(rgba(0, 251, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 251, 255, 0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px', 
              zIndex: 1, 
            }}
          />

          {/* Container do Conteúdo - Fica ACIMA da sobreposição */}
          <Container 
            maxWidth="sm" 
            sx={{ 
              position: 'relative', 
              zIndex: 2,
              py: 5 
            }}
          >
            {/* Título com Animação de Glitch (definida no App.css) */}
            <Typography 
              variant="h3" 
              className="glitch-text"
              sx={{ 
                color: 'primary.main', 
                mb: 5, 
                textAlign: 'center', 
                fontWeight: 'bold', 
                textShadow: '0 0 10px #00fbff, 0 0 20px #ff00ff',
              }}
            >
              HABIT_TRACKER_V1.0
            </Typography>
            
            {/* Seus componentes de Redux */}
            <HabitForm />
            <HabitList />
          </Container>
        </Box>
      </ThemeProvider>
    </Provider>
  );
}

export default App;