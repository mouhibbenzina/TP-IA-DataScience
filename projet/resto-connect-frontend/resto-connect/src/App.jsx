import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

import AuthPage from './pages/auth/AuthPage';

import StudentLayout from './pages/student/StudentLayout';
import Dashboard from './pages/student/Dashboard';
import MenusPage from './pages/student/MenusPage';
import ReservationPage from './pages/student/ReservationPage';
import QRCodePage from './pages/student/QRCodePage';
import ComptePage from './pages/student/ComptePage';

import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminMenus from './pages/admin/AdminMenus';
import AdminReservations from './pages/admin/AdminReservations';
import AdminFinances from './pages/admin/AdminFinances';
import AdminScanner from './pages/admin/AdminScanner';

function RequireAuth({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}><div style={{ width: 32, height: 32, border: '3px solid #185FA5', borderRightColor: 'transparent', borderRadius: '50%', animation: 'spin .6s linear infinite' }} /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/'} replace />;
  return children;
}

function AppRoutes() {
  const { user, loading } = useAuth();
  if (loading) return null;

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/'} replace /> : <AuthPage />} />

      <Route path="/" element={<RequireAuth role="student"><StudentLayout /></RequireAuth>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="menus" element={<MenusPage />} />
        <Route path="reserver" element={<ReservationPage />} />
        <Route path="qrcode" element={<QRCodePage />} />
        <Route path="compte" element={<ComptePage />} />
      </Route>

      <Route path="/admin" element={<RequireAuth role="admin"><AdminLayout /></RequireAuth>}>
        <Route index element={<AdminDashboard />} />
        <Route path="etudiants" element={<AdminStudents />} />
        <Route path="menus" element={<AdminMenus />} />
        <Route path="reservations" element={<AdminReservations />} />
        <Route path="finances" element={<AdminFinances />} />
        <Route path="scanner" element={<AdminScanner />} />
      </Route>

      <Route path="*" element={<Navigate to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" toastOptions={{ style: { fontFamily: 'Sora, sans-serif', fontSize: '14px', borderRadius: '10px' } }} />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
