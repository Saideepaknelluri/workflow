import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Paper, Typography, TextField, Button } from "@mui/material";

export default function ViewApplication() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const app = state?.application;
  if (!app || !app.data) {
    return <Typography>No application data</Typography>;
  }

  const { personal, address, bank } = app.data;

  return (
    <Box display="flex" justifyContent="center" p={4}>
      <Paper sx={{ p: 4, width: 700 }}>
        <Typography variant="h5" mb={2}>
          Application Details
        </Typography>

        <Typography mb={2}>
          <b>Status:</b> {app.status}
        </Typography>

        <Section title="Personal Details" data={personal} />
        <Section title="Address Details" data={address} />
        <Section title="Bank Details" data={bank} />

        <Box mt={3}>
          <Button variant="contained" onClick={() => navigate(-1)}>
            Back
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

function Section({ title, data }) {
  return (
    <>
      <Typography variant="h6" mt={3} mb={1}>
        {title}
      </Typography>
      {Object.entries(data || {}).map(([k, v]) => (
        <TextField
          key={k}
          label={k}
          value={v}
          fullWidth
          margin="dense"
          InputProps={{ readOnly: true }}
        />
      ))}
    </>
  );
}
