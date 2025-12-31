import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import { Box, Drawer } from '@mui/material';

export default function Layout(){
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(open => !open);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <Box>
      <Header onToggleSidebar={toggleSidebar} />

      <Drawer
        open={sidebarOpen}
        onClose={closeSidebar}
        variant="temporary"
        ModalProps={{ keepMounted: true }}
      >
        <Sidebar onClose={closeSidebar} />
      </Drawer>

      <Box sx={{ display: 'flex', minHeight: 'calc(100vh - 128px)' }}>
        <Box sx={{ flex: 1, p: 2 }}>
          <Outlet />
        </Box>
      </Box>
      <Footer />
    </Box>
  );
}
