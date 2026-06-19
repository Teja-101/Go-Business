import React from 'react';
import { Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';

const PublicRoute = ({ children }) => {
  const token = Cookies.get('jwt_token');

  if (token) {
    // Redirect authenticated users to the root dashboard
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicRoute;