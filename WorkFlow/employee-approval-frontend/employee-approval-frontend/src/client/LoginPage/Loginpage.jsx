// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   TextField,
//   Typography,
//   MenuItem,
//   Paper
// } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

//  // can be dynamic later

// export default function LoginPage() {
//   const navigate = useNavigate();

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [roleName, setRoleName] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async () => {
//     setError("");
//     if (
//   roleName.toUpperCase() === "ADMIN" &&
//   username.toUpperCase() === "ADMIN" &&
//   password === "Admin@123"
// ) {
    
//   navigate("/admin");
//   return;
// }

//     try {
//       const response = await axios.post(
//         "http://localhost:9090/api/auth/login",
//         {
//           username,
//           password,
//           roleName
//         }
//       );

//       const data = response.data;

//       // 🔐 store session data
//       localStorage.setItem("user", JSON.stringify(data));

//       // 👉 redirect based on role / services
//       navigate("/role-dashboard");

//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Invalid username / password / role"
//       );
//     }
//   };

//   return (
//     <Box
//       display="flex"
//       justifyContent="center"
//       alignItems="center"
//       height="100vh"
//       bgcolor="#f4f6f8"
//     >
//       <Paper elevation={4} sx={{ padding: 4, width: 350 }}>
//         <Typography variant="h5" textAlign="center" mb={2}>
//           Login
//         </Typography>

//         <TextField
         
//           label="Role"
//           fullWidth
//           margin="normal"
//           value={roleName}
//           onChange={(e) => setRoleName(e.target.value)}
//         >
          
//         </TextField>

//         <TextField
//           label="Username"
//           fullWidth
//           margin="normal"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         <TextField
//           label="Password"
//           type="password"
//           fullWidth
//           margin="normal"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         {error && (
//           <Typography color="error" mt={1}>
//             {error}
//           </Typography>
//         )}

//         <Button
//           variant="contained"
//           fullWidth
//           sx={{ mt: 2 }}
//           onClick={handleLogin}
//         >
//           Login
//         </Button>
//       </Paper>
//     </Box>
//   );
// }
import React, { useState, useEffect } from "react";
import { Box, Button, TextField, Typography, Paper, InputAdornment, IconButton, Alert, Link, MenuItem } from "@mui/material";

import axios from "axios";

const API = (() => {
  try {
    if (typeof process !== "undefined" && process && process.env && process.env.REACT_APP_API_BASE) {
      return process.env.REACT_APP_API_BASE;
    }
  } catch (e) {
    // ignore
  }
  if (typeof window !== "undefined" && window.__REACT_APP_API_BASE__) {
    return window.__REACT_APP_API_BASE__;
  }
  return "http://localhost:9090/api";
})();

import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { setUser } from '../../store/userSlice';

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [roleName, setRoleName] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    setError("");

    if (!username || !password || !roleName) {
      setError("All fields are required");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:9090/api/auth/login",
        { username, password, roleName }
      );

      dispatch(setUser(res.data));
      navigate("/post-login");

    } catch (e) {
      setError(e.response?.data?.message || "Invalid username / password / role");
    }
  };

  const [roles, setRoles] = useState([]);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [rolesError, setRolesError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setRolesLoading(true);
    (async function fetchRoles() {
      try {
        const res = await fetch(`${API}/admin/roles`);
        if (!res.ok) throw new Error(res.statusText || 'Failed to fetch roles');
        const data = await res.json();
        if (!mounted) return;
        const activeRoles = (Array.isArray(data) ? data : []).filter(r => !r.deleted);
        setRoles(activeRoles);
        if (activeRoles.length && !roleName) setRoleName(activeRoles[0].roleName);
      } catch (err) {
        if (!mounted) return;
        setRolesError(err.message || String(err));
      } finally {
        if (mounted) setRolesLoading(false);
      }
    })();

    return () => { mounted = false; };
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#f8fafc 0%, #e6eef8 100%)', p: 3 }}>
      <Paper sx={{ p: { xs: 3, sm: 6 }, width: { xs: '100%', sm: 420 }, maxWidth: 480, borderRadius: 2, boxShadow: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Box component="img" src="/cggimage.png" alt="logo" sx={{ width: 48, height: 48, borderRadius: 1, objectFit: 'cover' }} />
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>Sign in</Typography>
            <Typography variant="caption" color="text.secondary">Dynamic Approval Workflow</Typography>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {rolesError ? (
          <TextField
            label="Role"
            placeholder="e.g. ADMIN / HR / EMP"
            value={roleName}
            onChange={e => setRoleName(e.target.value.toUpperCase())}
            fullWidth
            margin="normal"
            helperText="Failed to load roles — enter role manually"
          />
        ) : (
          <TextField
            select
            label="Role"
            value={roleName}
            onChange={e => setRoleName(e.target.value)}
            fullWidth
            margin="normal"
            helperText={rolesLoading ? 'Loading roles...' : 'Select your role'}
            disabled={rolesLoading}
          >
            {roles.map(r => (
              <MenuItem key={r.id} value={r.roleName}>{r.roleName}</MenuItem>
            ))}
          </TextField>
        )}

        <TextField
          label="Username"
          fullWidth
          margin="normal"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <TextField
          label="Password"
          type={showPassword ? 'text' : 'password'}
          fullWidth
          margin="normal"
          value={password}
          onChange={e => setPassword(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(v => !v)}
                  edge="end"
                  sx={{ borderRadius: 1, p: 0.6 }}
                >
                  {showPassword ? (
                    // eye-off (clean)
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M2 2l20 20" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M17.94 17.94A10.94 10.94 0 0112 19c-7 0-11-7-11-7a20.15 20.15 0 014.13-5.32" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    // eye (clean)
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </IconButton>
              </InputAdornment>
            )
          }}
        />

        <Button fullWidth variant="contained" sx={{ mt: 1, py: 1.2 }} onClick={handleLogin}>
          Login
        </Button>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="caption" color="text.secondary">Need help? Contact <b>support@cgg.gov.in</b></Typography>
        </Box>
      </Paper>
    </Box>
  );
}
