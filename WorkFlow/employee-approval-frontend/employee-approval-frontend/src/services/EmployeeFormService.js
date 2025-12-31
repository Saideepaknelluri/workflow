// // src/services/EmployeeFormService.js
// import api from "./api";

// /**
//  * CREATE registration.
//  * Backend: POST /api/users
//  *
//  * Payload shape:
//  * {
//  *   signUpId: number,
//  *   personalData: {...},
//  *   addressData: {...},
//  *   bankData: {...}
//  * }
//  */
// export const createUser = (payload) => {
//   return api.post(`/users`, payload);
// };

// /**
//  * GET registration by signUpId
//  * Backend: GET /api/signup/{signUpId}
//  */
// export const getUserBySignUpId = (signUpId) => {
//   return api.get(`/signup/${signUpId}`);
// };

// /**
//  * UPDATE registration by signUpId
//  * Backend: PUT /api/signup/{signUpId}
//  *
//  * Payload shape: same as createUser
//  */
// export const updateUserBySignUpId = (signUpId, payload) => {
//   return api.put(`/signup/${signUpId}`, payload);
// };

// /**
//  * GET all users (for Admin / debugging)
//  * Backend: GET /api/users
//  */
// export const getAllUsers = () => {
//   return api.get(`/users`);
// };

// /**
//  * GET user by DB id (for HR/Admin detail pages)
//  * Backend: GET /api/users/{id}
//  */
// export const getUserById = (id) => {
//   return api.get(`/users/${id}`);
// };

// /* ============================================================================
//  *  HR WORKFLOW APIS
//  *  Backend controller: ApprovalWorkflowController, path: /api/workflow/hr/...
//  * ==========================================================================*/

// /**
//  * HR – list of registrations visible to HR
//  * Backend: GET /api/workflow/hr/registrations
//  */
// export const getAllUsersForHr = () => {
//   return api.get(`/workflow/hr/registrations`);
// };

// /**
//  * HR – approve and forward to Admin
//  * Backend: POST /api/workflow/hr/{signUpId}/approve
//  * Body: { remarks: "..." }
//  */
// export const hrApprove = (signUpId, remarks = "") => {
//   return api.post(`/workflow/hr/${signUpId}/approve`, {
//     remarks,
//   });
// };

// /**
//  * HR – reject
//  * Backend: POST /api/workflow/hr/{signUpId}/reject
//  * Body: { remarks: "..." }
//  */
// export const hrReject = (signUpId, remarks = "") => {
//   return api.post(`/workflow/hr/${signUpId}/reject`, {
//     remarks,
//   });
// };

// /* ============================================================================
//  *  ADMIN WORKFLOW APIS
//  *  Backend controller: ApprovalWorkflowController, path: /api/workflow/admin/...
//  * ==========================================================================*/

// /**
//  * Admin – registrations pending for Admin OR all visible to Admin
//  * Backend (as per your code): GET /api/workflow/admin/registrations
//  * Currently returns records from userService.getAllForAdminPending().
//  */
// export const getAllUsersForAdmin = () => {
//   return api.get(`/workflow/admin/registrations`);
// };

// /**
//  * Admin – approve (final approval)
//  * Backend: POST /api/workflow/admin/{signUpId}/approve
//  * Body: { remarks: "..." }
//  */
// export const adminApprove = (signUpId, remarks = "") => {
//   return api.post(`/workflow/admin/${signUpId}/approve`, {
//     remarks,
//   });
// };

// /**
//  * Admin – reject
//  * Backend: POST /api/workflow/admin/{signUpId}/reject
//  * Body: { remarks: "..." }
//  */
// export const adminReject = (signUpId, remarks = "") => {
//   return api.post(`/workflow/admin/${signUpId}/reject`, {
//     remarks,
//   });
// };

// /**
//  * Admin – send back to HR
//  * Backend: POST /api/workflow/admin/{signUpId}/send-back
//  * Body: { remarks: "..." }
//  */
// export const adminSendBackToHr = (signUpId, remarks = "") => {
//   return api.post(`/workflow/admin/${signUpId}/send-back`, {
//     remarks,
//   });
// };


// // ==== STATUS LOG APIs ====
// // Backend: GET /api/status-log/{signUpId}
// export const getStatusLogs = (signUpId) => {
//   return api.get(`/status-log/${signUpId}`);
// };

