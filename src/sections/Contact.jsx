import { useState } from 'react';
import { Box, Container, Stack, Typography, TextField, Button, IconButton } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import MailIcon from '@mui/icons-material/Mail';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import CheckIcon from '@mui/icons-material/Check';


function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const subjectText = encodeURIComponent(formData.subject || `Portfolio Message from ${formData.name}`);
    const bodyText = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href = `mailto:zainab.asgharkhan2007@gmail.com?subject=${subjectText}&body=${bodyText}`;

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <Box component="section" id="contact" sx={{ scrollMarginTop: '80px', pt: { xs: 5, md: 5 }, pb: { xs: 5, md: 6 } }}>
      <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              <Box
                  sx={{
                  width: '60px',
                  height: '7px',
                  backgroundColor: '#4A1240',
                  borderRadius: '10px',
                  }}
              />

              <Typography
                  component="h2"
                  sx={{
                  fontWeight: 700,
                  fontSize: { xs: '1.75rem', md: '2.5rem' },
                  color: '#281726',
                  mb: 1,
                  }}
              >
                Contact Me
              </Typography>

              <Box
                sx={{
                  width: '60px',
                  height: '7px',
                  backgroundColor: '#4A1240',
                  borderRadius: '10px',
                  }}
              />
              </Box>

              <Box component="form"
                onSubmit={handleSubmit}
                sx={{
                  maxWidth: '600px',
                  mx: 'auto',
                  mt: 3,
                  backgroundColor: '#FAF7ED',
                  border: '1px solid rgba(74, 18, 64, 0.18)',
                  borderTop: '4px solid #4A1240',
                  borderRadius: 3,
                  p: { xs: 2.5, md: 3.5 }
                }}>
                <Stack spacing={2}>
                  <Box sx={{display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5}}>
                    <Box>
                      <Typography component="label" htmlFor="contact-name" sx={{ fontWeight: 600, fontSize: '0.85rem', color: '#281726', mb: 0.8 }}>
                        Name
                      </Typography>
                      <TextField fullWidth name="name" id="contact-name" value={formData.name} onChange={handleChange} placeholder="Your Name" size="small" required autoComplete="off" />
                    </Box>

                    <Box>
                      <Typography component="label" htmlFor="contact-email" sx={{ fontWeight: 600, fontSize: '0.85rem', color: '#281726', mb: 0.8 }}>
                        Email
                      </Typography>
                      <TextField fullWidth name="email" id="contact-email" value={formData.email} onChange={handleChange} placeholder="you@example.com" size="small" type="email" required autoComplete="off" />
                    </Box>
                  </Box>

                  <Box>
                      <Typography component="label" htmlFor="contact-subject" sx={{ fontWeight: 600, fontSize: '0.85rem', color: '#281726', mb: 0.8 }}>
                        Subject
                      </Typography>
                      <TextField fullWidth name="subject" id="contact-subject" value={formData.subject} onChange={handleChange} placeholder="How can I help you?" size="small" autoComplete="off" />
                  </Box>

                  <Box>
                    <Typography component="label" htmlFor="contact-message" sx={{fontWeight: 600, fontSize: '0.85rem', color: '#281726', mb: 0.8}}>
                      Message
                    </Typography>
                    <TextField fullWidth multiline name="message" id="contact-message" value={formData.message} onChange={handleChange} placeholder="Type your message here" rows={3} required autoComplete="off" />
                  </Box>

                  <Button
                    type='submit'
                    variant="contained"
                    fullWidth
                    startIcon={submitted ? <CheckIcon /> : null}
                    endIcon={!submitted ? <ArrowForwardIcon /> : null}
                    sx={{
                      backgroundColor: submitted ? '#744A68' : '#4A1240',
                      color: '#FAF7ED',
                      py: 1.3,
                      borderRadius: 2,
                      fontWeight: 600,
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: submitted ? '#744A68' : '#380d30',
                      },
                    }}
                  >
                    {submitted ? 'Opening your email app...' : 'Send Message'}
                  </Button>
                </Stack>
              </Box>

              <Stack spacing={2} direction="row" sx={{ justifyContent: 'center', mt: 3.5 }}>
                    <IconButton
                      component="a"
                      href='mailto:zainab.asgharkhan2007@gmail.com'
                      aria-label='Email'
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2.5,
                        color: '#4A1240',
                        border: '1px solid rgba(74, 18, 64, 0.22)',
                        '&:hover': {
                          backgroundColor: '#4A1240',
                          color: '#FAF7ED',
                        },
                      }}
                    > 
                      <MailIcon  size="small"/>
                    </IconButton>

                    <IconButton
                      component="a"
                      href='https://www.linkedin.com/in/zainab-asghar-954b75452/'
                      target='_blank'
                      aria-label='LinkedIn'
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2.5,
                        color: '#4A1240',
                        border: '1px solid rgba(74, 18, 64, 0.22)',
                        '&:hover': {
                          backgroundColor: '#4A1240',
                          color: '#FAF7ED',
                        },

                      }}
                    >
                      <LinkedInIcon size="small"/>
                    </IconButton>

                    <IconButton
                      component="a"
                      href='https://github.com/ZainabAsghar2007'
                      target='_blank'
                      aria-label='GitHub'
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2.5,
                        color: '#4A1240',
                        border: '1px solid rgba(74, 18, 64, 0.22)',
                        '&:hover': {
                          backgroundColor: '#4A1240',
                          color: '#FAF7ED',
                        },

                      }}
                    >
                      <GitHubIcon size="small"/>
                    </IconButton>
                    
              </Stack>
            </Container>
      </Box>
      
  )
}

export default Contact
