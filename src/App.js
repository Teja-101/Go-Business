import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ReferralDetail from './pages/ReferralDetail';

// Temporary placeholder components for compilation
const NotFound = () => <div style={{ padding: '20px' }}><h1>404 - Page Not Found</h1></div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route: Login */}
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />

        {/* Protected Route: Dashboard Root */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        {/* Protected Route: Referral Detailed View */}
        <Route 
          path="/referral/:id" 
          element={
            <ProtectedRoute>
              <ReferralDetail />
            </ProtectedRoute>
          } 
        />

        {/* Optional Redirect Route */}
        <Route 
          path="/dashboard/referrals" 
          element={<Navigate to="/" replace />} 
        />

        {/* Public Route: 404 Not Found (Explicitly kept outside ProtectedRoute) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;