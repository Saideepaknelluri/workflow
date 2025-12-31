import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Home(){
  const user = useSelector(state => state.user.user) || JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  return (
    <Box p={4} display="flex" justifyContent="center">
      <Paper sx={{ p: 4, width: 700 }}>
        <Typography variant="h4" mb={2}>Welcome to Dynamic Approval Workflow</Typography>
        <Typography mb={2}>Hello {user ? user.username : 'Guest'} — this is the home page.</Typography>

        {user ? (
          <Box display="flex" gap={2}>
            <Button variant="contained" onClick={() => navigate('/post-login')}>Go to Dashboard</Button>
            <Button onClick={() => navigate('/role-dashboard')}>Role Dashboard</Button>
          </Box>
        ) : (
          <Button variant="contained" onClick={() => navigate('/login')}>Login</Button>
        )}
      </Paper>
    </Box>
  );
}
