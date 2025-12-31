import React from 'react';
import { Box, Paper, List, ListItemButton, ListItemText, Collapse, ListItemIcon } from '@mui/material';
import { FaHome, FaChevronDown, FaChevronUp, FaCog } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Sidebar({ onClose }){
  const navigate = useNavigate();
  const user = useSelector(state => state.user.user) || JSON.parse(localStorage.getItem('user'));
  const [openServices, setOpenServices] = React.useState(false);

  // If no user, show minimal sidebar with Home and Login
  if(!user) {
    return (
      <Box sx={{ width: 350, p: 2 }}>
        <Paper sx={{ p: 1 }}>
          <List>
            <ListItemButton onClick={() => navigate('/home')}>
              <ListItemIcon><FaHome /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>
          </List>
        </Paper>
      </Box>
    );
  }

  const role = user.roleName;
  const isApprover = role === 'HR' || role === 'DG' || role === 'ADMIN';

  return (
    <Box sx={{ width: 240, p: 2 }}>
      <Paper sx={{ p: 1 }}>
        <List>
          <ListItemButton onClick={() => { navigate('/home'); onClose?.(); }}>
            <ListItemIcon><FaHome /></ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>

          {role === 'EMP' && (
            <ListItemButton onClick={() => { navigate('/application-dashboard'); onClose?.(); }}>
              <ListItemText primary="My Applications" />
            </ListItemButton>
          )}

          {(isApprover) && (
            <>
              <ListItemButton onClick={() => { navigate('/role-dashboard'); onClose?.(); }}>
                <ListItemText primary="Role Dashboard" />
              </ListItemButton>

              <ListItemButton onClick={() => { navigate('/service-dashboard'); onClose?.(); }}>
                <ListItemText primary="Service Approvals" />
              </ListItemButton>
            </>
          )}

          {/* Services dropdown (mapped by role) */}
          <ListItemButton onClick={() => setOpenServices(s => !s)}>
            <ListItemText primary="Services" />
            {openServices ? <FaChevronUp /> : <FaChevronDown />}
          </ListItemButton>

          <Collapse in={openServices} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {user.services?.length ? (
                user.services.map(s => (
                  <ListItemButton key={s.serviceId} sx={{ pl: 4 }} onClick={() => {
                    // If service has explicit employee-facing URL, use it, otherwise route to approval service
                    if (s.serviceUrl && s.serviceUrl.includes('employee-registration')) {
                      navigate('/employee-registration');
                    } else {
                      navigate(`/service/${s.serviceId}/pending`);
                    }
                    onClose?.();
                  }}>
                    <ListItemText primary={s.serviceName} />
                  </ListItemButton>
                ))
              ) : (
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemText primary="No services" />
                </ListItemButton>
              )}
            </List>
          </Collapse>

        </List>
      </Paper>
    </Box>
  );
}


