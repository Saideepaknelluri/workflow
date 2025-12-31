import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from 'react-redux';

import LoginPage from "./client/LoginPage/Loginpage";
import PostLoginRouter from "./Pages/PostLoginRouter";
import Role_Dashboard from "./client/LoginPage/Role_dashboard";
import AdminPage from "./components/AdminPage";

import NewRegistration from "./Pages/NewRegistration";
import ApplicationDashboard from "./Pages/ApplicationDashboard";
import ViewApplication from "./Pages/ViewApplicaton";
import UpdateApplication from "./Pages/UpdateApplication";
import ServiceApprovalPage from "./Pages/ServiceApprovalPage";

import Layout from './components/Layout';
import Home from './pages/Home';
import RequireAuth from './components/RequireAuth';
import RequireRole from './components/RequireRole';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';

export default function App() {
  const storeUser = useSelector(state => state.user.user);
  const user = storeUser || JSON.parse(localStorage.getItem("user"));

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to={user ? "/post-login" : "/home"} />} />

        <Route path="home" element={<Home />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="post-login" element={<RequireAuth><PostLoginRouter /></RequireAuth>} />

        <Route path="admin" element={<RequireAuth><RequireRole allowedRoles={["ADMIN"]}><AdminPage /></RequireRole></RequireAuth>} />
        <Route path="role-dashboard" element={<RequireAuth><RequireRole allowedRoles={["HR","DG","ADMIN"]}><Role_Dashboard /></RequireRole></RequireAuth>} />

        <Route path="new-registration" element={<RequireAuth><RequireRole allowedRoles={["EMP"]}><NewRegistration /></RequireRole></RequireAuth>} />
        <Route path="employee-registration" element={<RequireAuth><RequireRole allowedRoles={["EMP"]}><NewRegistration /></RequireRole></RequireAuth>} />
        <Route path="application-dashboard" element={<RequireAuth><RequireRole allowedRoles={["EMP"]}><ApplicationDashboard /></RequireRole></RequireAuth>} />
        <Route path="view-application" element={<RequireAuth><RequireRole allowedRoles={["EMP","HR","DG","ADMIN"]}><ViewApplication /></RequireRole></RequireAuth>} />
        <Route path="update-application" element={<RequireAuth><RequireRole allowedRoles={["EMP"]}><UpdateApplication /></RequireRole></RequireAuth>} />

        <Route path="service/:serviceId/pending" element={<RequireAuth><RequireRole allowedRoles={["HR","DG","ADMIN"]}><ServiceApprovalPage /></RequireRole></RequireAuth>} />

        <Route path="unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
