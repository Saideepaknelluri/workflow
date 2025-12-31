import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function RequireRole({ children, allowedRoles = [] }) {
  const user = useSelector(state => state.user.user);

  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles.length === 0) return children;

  if (!allowedRoles.includes(user.roleName)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
