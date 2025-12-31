// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Typography,
//   Menu,
//   MenuItem,
//   Paper
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function Role_Dashboard() {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));
//   const [anchorEl, setAnchorEl] = useState(null);

//   if (!user) {
//     navigate("/login");
//     return null;
//   }

//   const handleOpen = (e) => setAnchorEl(e.currentTarget);
//   const handleClose = () => setAnchorEl(null);

//   const handleServiceClick = async (service) => {
//     handleClose();

//     // 👤 EMP FLOW
//     if (user.roleName === "EMP") {
//       try {
//         const res = await axios.get(
//           `http://localhost:9090/api/applications/user/${user.userId}`
//         );

//         if (!res.data || res.data.length === 0) {
//           navigate("/new-registration");
//         } else {
//           navigate("/application-dashboard");
//         }
//       } catch {
//         navigate("/new-registration");
//       }
//       return;
//     }

//     // 🧑‍💼 APPROVER FLOW
//     navigate(`/service/${service.serviceId}/pending`);
//   };

//   return (
//     <Box p={4}>
//       <Paper sx={{ p: 3 }}>
//         <Typography variant="h5">
//           Welcome, {user.username}
//         </Typography>

//         <Typography variant="subtitle1">
//           Role: {user.roleName}
//         </Typography>

//         <Button sx={{ mt: 2 }} variant="contained" onClick={handleOpen}>
//           Services
//         </Button>

//         <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
//           {user.services?.length ? (
//             user.services.map((service) => (
//               <MenuItem
//                 key={service.serviceId}
//                 onClick={() => handleServiceClick(service)}
//               >
//                 {service.serviceName}
//               </MenuItem>
//             ))
//           ) : (
//             <MenuItem disabled>No services</MenuItem>
//           )}
//         </Menu>
//       </Paper>
//     </Box>
//   );
// }


import React, { useState } from "react";
import { Box, Button, Menu, MenuItem, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useSelector } from 'react-redux';

export default function Role_Dashboard() {
  const navigate = useNavigate();
  const user = useSelector(state => state.user.user) || JSON.parse(localStorage.getItem("user"));
  const [anchorEl, setAnchorEl] = useState(null);

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <Box p={4}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5">Welcome, {user.username}</Typography>
        <Typography>Role: {user.roleName}</Typography>

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={e => setAnchorEl(e.currentTarget)}
        >
          Services
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          {user.services?.length ? (
            user.services.map(s => (
              <MenuItem
                key={s.serviceId}
                onClick={() => navigate(`/service/${s.serviceId}/pending`)}
              >
                {s.serviceName}
              </MenuItem>
            ))
          ) : (
            <MenuItem disabled>No services assigned</MenuItem>
          )}
        </Menu>
      </Paper>
    </Box>
  );
}
