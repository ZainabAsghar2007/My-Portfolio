import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills'
import Projects from './sections/Projects';
import Contact from './sections/Contact'
import Footer from './components/Footer'

const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#FBF3E6',   
      paper: '#FFFAF3',    
    },
    primary: {
      main: '#4A1240',
    },
    text: {
      primary: '#2B1726',
      secondary: '#744A68',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ width: '100%', minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;