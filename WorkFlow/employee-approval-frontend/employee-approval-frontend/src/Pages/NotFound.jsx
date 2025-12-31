import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function NotFound(){
  const navigate = useNavigate();
  return (
    <Box p={4} display="flex" justifyContent="center">
      <Paper sx={{ p: 4, width: 600 }}>
        <Typography variant="h4" mb={2}>404 - Not Found</Typography>
        <Typography mb={2}>The page you're looking for doesn't exist.</Typography>
        <Button variant="contained" onClick={() => navigate('/home')}>Go to Home</Button>
      </Paper>
    </Box>
  );
}
