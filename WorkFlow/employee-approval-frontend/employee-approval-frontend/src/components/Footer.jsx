import React from 'react';
import { Box, Typography, Grid, Link as MuiLink, Divider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Footer(){
  const user = useSelector(state => state.user.user);
  const dashboardUrl = user
    ? (user.roleName === 'EMP' ? '/application-dashboard' : (user.roleName === 'ADMIN' ? '/admin' : '/role-dashboard'))
    : '/login';

  return (
    <Box component="footer" sx={{ mt: 6, bgcolor: '#0f1724', color: '#fff', py: { xs: 4, md: 6 } }}>
      <Grid container spacing={3} sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 3 } }}>
        <Grid item xs={12} md={5}>
          <Typography variant="h6" mb={1}>Centre for Good Governance</Typography>
          <Typography variant="body2" sx={{ opacity: 0.85, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
            Dynamic Approval Workflow provides a secure, auditable way to manage employee
            requests and approvals across departments. We build digital governance
            solutions that make public services faster, transparent and citizen-centric.
          </Typography>
        </Grid>

        <Grid item xs={12} sm={6} md={3} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Typography variant="subtitle1" mb={1}>Quick Links</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
            <MuiLink component={RouterLink} to="/home" color="inherit">Home</MuiLink>
            <MuiLink component={RouterLink} to={dashboardUrl} color="inherit">Dashboard</MuiLink>
            {!user && <MuiLink component={RouterLink} to="/login" color="inherit">Login</MuiLink>}
          </Box>
        </Grid>

        <Grid item xs={12} sm={6} md={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Typography variant="subtitle1" mb={1}>Contact</Typography>
          <Typography variant="body2">Email: <MuiLink href="mailto:contact@cgg.gov.in" color="inherit">contact@cgg.gov.in</MuiLink></Typography>
          <Typography variant="body2">Phone: <MuiLink href="tel:6302673988" color="inherit">+91 6302673988</MuiLink></Typography>

        </Grid>
      </Grid>

      <Divider sx={{ bgcolor: 'rgba(255,255,255,0.06)', mt: 3 }} />

      <Box sx={{ textAlign: 'center', pt: 2 }}>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>© {new Date().getFullYear()} Centre for Good Governance. All rights reserved.</Typography>
      </Box>
    </Box>
  );
}
