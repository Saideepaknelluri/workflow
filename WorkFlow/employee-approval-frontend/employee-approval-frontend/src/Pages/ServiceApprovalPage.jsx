import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Button,
  Divider
} from "@mui/material";
import axios from "axios";
import { useSelector } from 'react-redux';

export default function ServiceApprovalPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const user = useSelector(state => state.user.user) || JSON.parse(localStorage.getItem("user"));
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (!user || user.roleName === "EMP") {
      navigate("/role-dashboard");
      return;
    }

    axios
      .get(
        `http://localhost:9090/api/tasks/role/${user.roleId}/pending?serviceId=${serviceId}`
      )
      .then((res) => setTasks(res.data))
      .catch(() => alert("Failed to load pending tasks"));
  }, [user, serviceId]);

  // 🔥 FETCH FULL APPLICATION BEFORE VIEW
  const handleView = async (applicationId) => {
    try {
      const res = await axios.get(
        `http://localhost:9090/api/applications/${applicationId}`
      );

      navigate("/view-application", {
        state: { application: res.data }
      });
    } catch (e) {
      alert("Failed to load application details");
    }
  };

  const handleAction = (taskId, action) => {
    axios
      .post(`http://localhost:9090/api/tasks/${taskId}/action`, {
        action,
        comment: "Reviewed"
      })
      .then(() =>
        setTasks((prev) => prev.filter((t) => t.taskId !== taskId))
      )
      .catch(() => alert("Action failed"));
  };

  return (
    <Box p={4}>
      <Typography variant="h5" mb={3}>
        Pending Applications
      </Typography>

      {tasks.length === 0 && (
        <Typography>No pending applications</Typography>
      )}

      {tasks.map((task) => (
        <Paper key={task.taskId} sx={{ p: 3, mb: 2 }}>
          <Typography><b>Application ID:</b> {task.applicationId}</Typography>
          <Typography><b>Service:</b> {task.serviceName}</Typography>
          <Typography><b>Level:</b> {task.levelNo}</Typography>

          <Divider sx={{ my: 2 }} />

          <Box display="flex" gap={2}>
            <Button
              variant="outlined"
              onClick={() => handleView(task.applicationId)}
            >
              View
            </Button>

            <Button
              color="success"
              variant="contained"
              onClick={() => handleAction(task.taskId, "APPROVED")}
            >
              Approve
            </Button>

            <Button
              color="error"
              variant="contained"
              onClick={() => handleAction(task.taskId, "REJECTED")}
            >
              Reject
            </Button>
          </Box>
        </Paper>
      ))}
    </Box>
  );
}
