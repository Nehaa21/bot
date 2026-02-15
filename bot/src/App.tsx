import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Login from './components/auth/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import MyRequests from './pages/MyRequests/MyRequests';
import Templates from './pages/Templates/Templates';
import Approvals from './pages/Approvals/Approvals';
import Reports from './pages/Reports/Reports';
import ConfluenceSync from './pages/ConfluenceSync/ConfluenceSync';
import Settings from './pages/Settings/Settings';

const App: React.FC = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route
        path="/"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="my-requests" element={<MyRequests />} />
        <Route path="templates" element={<Templates />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="reports" element={<Reports />} />
        <Route path="confluence-sync" element={<ConfluenceSync />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};

export default App;