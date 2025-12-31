import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Paper, Typography, Button } from "@mui/material";
import NewRegistration from "./NewRegistration";

export default function UpdateApplication() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const app = state?.application;
  if (!app || !app.data) {
    return <Typography>No application data</Typography>;
  }

  return (
    <NewRegistration
      existingData={app.data}
      applicationId={app.applicationId}
      isResubmit={true}
      onSuccess={() => navigate("/application-dashboard")}
    />
  );
}
