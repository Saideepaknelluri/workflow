import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Avatar, Chip, useMediaQuery, Menu, MenuItem } from '@mui/material';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearUser } from '../store/userSlice';
import { FaBars } from 'react-icons/fa';

export default function Header({ onToggleSidebar }) {
  const user = useSelector(state => state.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  // Use a plain media query string to avoid requiring a ThemeProvider
  const isSmall = useMediaQuery('(max-width:600px)');

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleMenu = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    dispatch(clearUser());
    navigate('/login');
  };

  const dashboardUrl = user
    ? (user.roleName === 'EMP' ? '/application-dashboard' : (user.roleName === 'ADMIN' ? '/admin' : '/role-dashboard'))
    : '/login';

  return (
    <AppBar position="static" sx={{ background: 'linear-gradient(90deg,#0b5ed7 0%, #0069c0 100%)' }}>
      <Toolbar sx={{ gap: 2 }}>
        <IconButton color="inherit" edge="start" sx={{ mr: 1 }} onClick={onToggleSidebar} aria-label="menu">
          <FaBars />
        </IconButton>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 3 }}>
          <Box component="img" src="/cggimage.png" alt="CGG logo" sx={{ width: isSmall ? 36 : 44, height: isSmall ? 36 : 44, borderRadius: '8px', objectFit: 'cover' }} />

          <Box sx={{ display: isSmall ? 'none' : 'flex', flexDirection: 'column' }}>
            <Typography variant={isSmall ? 'subtitle1' : 'h6'} sx={{ lineHeight: 1 }}>
              Dynamic Approval Workflow
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>Centre for Good Governance</Typography>
          </Box>

          {!isSmall && <Button color="inherit" component={RouterLink} to="/home" sx={{ ml: 2 }}>Home</Button>}
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {user ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: isSmall ? 0.5 : 1 }}>
            {!isSmall && <Button color="inherit" component={RouterLink} to={dashboardUrl}>Dashboard</Button>}
            <Chip label={user.roleName} size={isSmall ? 'small' : 'medium'} color="primary" sx={{ color: '#fff' }} />
            {!isSmall && <Typography variant="body2" sx={{ mx: 1 }}>{user.username}</Typography>}

            {/* Compact menu on small screens */}
            {isSmall ? (
              <>
                <IconButton color="inherit" onClick={handleMenu} aria-label="open user menu">
                  <Avatar sx={{ width: 32, height: 32 }}>{user.username?.[0]?.toUpperCase()}</Avatar>
                </IconButton>
                <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
                  <MenuItem onClick={() => { handleClose(); navigate(dashboardUrl); }}>Dashboard</MenuItem>
                  <MenuItem onClick={() => { handleClose(); handleLogout(); }}>Logout</MenuItem>
                </Menu>
              </>
            ) : (
              <Button color="inherit" variant="outlined" sx={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }} onClick={handleLogout}>
                Logout
              </Button>
            )}
          </Box>
        ) : (
          // Hide the Login button when already on the login page
          location.pathname !== '/login' && (
            <Button color="inherit" component={RouterLink} to="/login">Login</Button>
          )
        )}
      </Toolbar>
    </AppBar>
  );
}
