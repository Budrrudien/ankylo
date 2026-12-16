import { createTheme } from '@mui/material'

// App-wide MUI theme: page background colour, rounded corners, and buttons without all-caps text
const theme = createTheme({
  palette: {
    background: {
      default: '#F5F7FA',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none' },
      },
    },
  },
})

export default theme