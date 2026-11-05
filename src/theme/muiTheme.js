import { createTheme } from '@mui/material/styles';

// Тема меняет оформление готовых компонентов, но не управляет данными и маршрутами.
export const muiTheme = createTheme({
  palette: {
    primary: { main: '#225368' },
    error: { main: '#a53724' },
    background: { default: '#f3f6f6' },
  },
  shape: { borderRadius: 12 },
  typography: { fontFamily: 'Inter, "Segoe UI", Arial, sans-serif' },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 700 },
      },
    },
  },
});
