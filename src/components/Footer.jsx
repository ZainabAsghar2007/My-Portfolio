import { Box, Container, Divider, Typography } from '@mui/material';

function Footer() {
  return (
    <Box component="footer" sx={{ backgroundColor: '#FBF3E6', pt: 1, pb: 4}}>
      <Container maxWidth="lg">
        <Divider sx={{ mb: 3, borderColor: 'rgba(74, 18, 64, 0.12)'}} />
        <Typography
          variant="body2"
          align="center"
          sx={{
            color: 'rgba(74, 18, 64, 0.65)',
            fontSize: '0.875rem',
            letterSpacing: '0.2px',
          }}
        >
          &copy; {new Date().getFullYear()} Zainab Asghar &mdash; Built with React &amp; Material UI
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;