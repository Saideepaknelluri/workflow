import axios from "axios";

const BASE_URL = "http://localhost:9090/api";

export const getApplicationByUser = (userId) =>
  axios.get(`${BASE_URL}/applications/user/${userId}`);

export const submitApplication = (payload) =>
  axios.post(`${BASE_URL}/applications`, payload);

// 🔥 PENDING TASKS FOR ROLE
export const getPendingTasksByRole = (roleId) =>
  axios.get(`${BASE_URL}/tasks/role/${roleId}/pending`);

// 🔥 APPROVE / REJECT
export const actOnTask = (taskId, action, comment) =>
  axios.post(`${BASE_URL}/tasks/${taskId}/action`, {
    action,
    comment,
  });
