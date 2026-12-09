import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#4669d8',
      dark: '#3654b5',
    },
    background: {
      default: '#f7f8fa',
      paper: '#fff',
    },
    text: {
      primary: '#172436',
      secondary: '#788597',
    },
    divider: '#e9edf2',
  },
  shape: {
    borderRadius: 6,
  },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    button: {
      textTransform: 'none',
    },
  },
});

export default theme;
