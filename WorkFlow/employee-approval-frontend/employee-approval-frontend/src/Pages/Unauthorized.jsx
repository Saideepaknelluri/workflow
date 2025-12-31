import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Unauthorized(){
  const navigate = useNavigate();
  return (
    <Box p={4} display="flex" justifyContent="center">
      <Paper sx={{ p: 4, width: 600 }}>
        <Typography variant="h4" mb={2}>Unauthorized</Typography>
        <Typography mb={2}>You do not have permission to access this page.</Typography>
        <Button variant="contained" onClick={() => navigate('/home')}>Go to Home</Button>
      </Paper>
    </Box>
  );
}
