import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import AppLayout from './components/layout/AppLayout';
import AssetsModule from './pages/AssetsModule';
import IssuesModule from './pages/IssuesModule';
import AIModule from './pages/AIModule';
import AlertsModule from './pages/AlertsModule';
import PredictiveModule from './pages/PredictiveModule';
import HealthModule from './pages/HealthModule';
import ReportsModule from './pages/ReportsModule';
import CityMap from './pages/MapPage';
import InfraWatchPrototype from './pages/InfraWatchPrototype';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

function AppRoutes() {
  const { user } = useAuth();
  if (!user) return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/prototype" element={<InfraWatchPrototype />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="map" element={<CityMap />} />
        <Route path="assets" element={<AssetsModule />} />
        <Route path="issues" element={<IssuesModule />} />
        <Route path="ai" element={<AIModule />} />
        <Route path="alerts" element={<AlertsModule />} />
        <Route path="maintenance" element={<PredictiveModule />} />
        <Route path="health" element={<HealthModule />} />
        <Route path="reports" element={<ReportsModule />} />
        <Route path="prototype" element={<InfraWatchPrototype />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <Toaster position="top-right" toastOptions={{
        style: { background:'#111318', color:'#D4DCE8', border:'1px solid #1E2330' }
      }} />
    </AuthProvider>
  );
}
