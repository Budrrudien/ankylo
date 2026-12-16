import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';


// Top bar shared by the pages: shows the page title and an action button. The text and click handler for the button come from the page as props
export default function ButtonAppBar({
  title,
  buttonText,
  onButtonClick
}) {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static"
        sx={{ bgcolor: '#F5F7FA' }}>
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              color: "black",
              fontWeight: 700
            }}
          >
            {title}
          </Typography>
          {buttonText && (
            <Button
              variant="contained"
              onClick={onButtonClick}
              sx={{ bgcolor: '#111', color: 'white', fontWeight: 600, fontSize: 14, '&:hover': { bgcolor: '#333' } }}
            >
              {buttonText}
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}