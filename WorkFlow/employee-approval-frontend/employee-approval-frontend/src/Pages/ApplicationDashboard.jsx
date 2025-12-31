import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from 'react-redux';
import { FaCheckCircle, FaTimesCircle, FaPaperPlane, FaArrowRight, FaRedo } from 'react-icons/fa';

export default function ApplicationDashboard() {
  const navigate = useNavigate();
  const user = useSelector(state => state.user.user) || JSON.parse(localStorage.getItem("user"));
  const [application, setApplication] = useState(null);

  const [statusLog, setStatusLog] = useState([]);
  const [loadingStatus, setLoadingStatus] = useState(false);
  // trigger animations when statusLog updates
  const [playAnimation, setPlayAnimation] = useState(false);

  useEffect(() => {
    if (!statusLog || statusLog.length === 0) return;
    setPlayAnimation(true);
    const t = setTimeout(() => setPlayAnimation(false), 8000);
    return () => clearTimeout(t);
  }, [statusLog]);

  useEffect(() => {
    axios
      .get(`http://localhost:9090/api/applications/user/${user.userId}`)
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setApplication(res.data[0]);
        }
      })
      .catch(() => alert("Failed to load application"));
  }, []);

  // fetch status log when application is available (and poll)
  useEffect(() => {
    if (!application) return;
    let mounted = true;

    const fetchStatus = async () => {
      setLoadingStatus(true);
      try {
        const appId = application.id ?? application.applicationId ?? application.application_id ?? application.applicationId;
        const res = await axios.get(`http://localhost:9090/api/applications/${appId}/status-log`);
        if (mounted) setStatusLog(res.data || []);
      } catch (e) {
        console.error('Failed to load status log', e);
      } finally {
        if (mounted) setLoadingStatus(false);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 10000); // poll every 10s
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [application]);

  const colorForAction = action => {
    if (!action) return '#1976d2';
    if (action.includes('APPROVED')) return '#2e7d32';
    if (action.includes('REJECT')) return '#d32f2f';
    if (action.includes('SUBMIT') || action.includes('RESUBMIT')) return '#1976d2';
    if (action.includes('ASSIGNED')) return '#ed6c02';
    return '#616161';
  };

  const iconForAction = action => {
    if (!action) return <FaPaperPlane />;
    if (action.includes('APPROVED')) return <FaCheckCircle />;
    if (action.includes('REJECT')) return <FaTimesCircle />;
    if (action.includes('SUBMIT') || action.includes('RESUBMIT')) return <FaPaperPlane />;
    if (action.includes('ASSIGNED')) return <FaArrowRight />;
    return <FaRedo />;
  };

  if (!application) return <Typography>Loading...</Typography>;

  const sortedLog = [...statusLog].sort((a,b)=> new Date(a.createdAt) - new Date(b.createdAt));

  return (
    <Box display="flex" justifyContent="center" p={4}>
      <Box sx={{ width: 700 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" mb={2}>
            Application Status
          </Typography>

          <Typography>
            <b>Reference No:</b> {application.referenceNo}
          </Typography>
          <Typography>
            <b>Status:</b> {application.status}
          </Typography>
          <Typography>
            <b>Current Level:</b>{" "}
            {application.currentLevel ?? "Completed"}
          </Typography>

          <Box mt={3} display="flex" justifyContent="space-between">
            <Button
              variant="outlined"
              onClick={() =>
                navigate("/view-application", { state: { application } })
              }
            >
              View
            </Button>

            {application.status === "REJECTED" && (
              <Button
                variant="contained"
                onClick={() =>
                  navigate("/update-application", {
                    state: { application },
                  })
                }
              >
                Update & Resubmit
              </Button>
            )}
          </Box>
        </Paper>

        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" mb={2}>Status Log</Typography>

          {loadingStatus && <Typography variant="body2">Refreshing status...</Typography>}

          {sortedLog.length === 0 && !loadingStatus && (
            <Typography variant="body2">No status updates yet.</Typography>
          )}

          <Box>
            {sortedLog.map((s, idx) => {
              const isLast = idx === sortedLog.length - 1;
              const delay = `${idx * 90}ms`;

              return (
                <Box key={s.id} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', position: 'relative', mb: 2 }}>
                  <Box sx={{ width: 96, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Box sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: colorForAction(s.action),
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: playAnimation ? 'scale(1)' : 'scale(0.85)',
                      transition: `transform 420ms cubic-bezier(.2,.8,.2,1) ${delay}`
                    }}>
                      <Box component="span" sx={{ fontSize: 14 }}>{iconForAction(s.action)}</Box>
                    </Box>

                    {!isLast && (
                      <Box sx={{
                        mt: 1,
                        display: 'flex',
                        alignItems: 'center',
                        height: 28,
                        transition: `all 420ms ease ${delay}`
                      }}>
                        <Box sx={{
                          width: 2,
                          height: '100%',
                          background: '#e0e0e0',
                          transform: playAnimation ? 'scaleY(1)' : 'scaleY(0.6)',
                          opacity: playAnimation ? 1 : 0.6,
                          transformOrigin: 'top',
                          transition: `transform 420ms cubic-bezier(.2,.8,.2,1) ${delay}`
                        }} />

                        <Box sx={{ ml: 1 }}>
                          <Box sx={{
                            transform: playAnimation ? 'translateY(0)' : 'translateY(-6px)',
                            opacity: playAnimation ? 1 : 0,
                            transition: `all 520ms cubic-bezier(.2,.8,.2,1) ${delay}`
                          }}>
                            <FaArrowRight color="#9e9e9e" />
                          </Box>
                        </Box>
                      </Box>
                    )}
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontWeight: 700 }}>{s.action.replace(/_/g, ' ')}</Typography>
                    {s.comment && <Typography variant="body2" color="text.secondary">{s.comment}</Typography>}
                    <Typography variant="caption" color="text.secondary">{new Date(s.createdAt).toLocaleString()} {s.actorRoleId ? `· roleId: ${s.actorRoleId}` : ''}</Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
