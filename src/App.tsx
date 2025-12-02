import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DiseasePrediction from './pages/DiseasePrediction';
import BMICalculator from './pages/BMICalculator';
import ReportAnalysis from './pages/ReportAnalysis';
import Reminders from './pages/Reminders';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('isAuthenticated');
    if (stored === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };

  const RequireAuth = ({ children }: { children: React.ReactElement }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <Layout isAuthenticated={isAuthenticated} onLogout={handleLogout}>
      <Routes>
        {/* Root: if logged in, go to Home, otherwise to Login */}
        <Route
          path="/"
          element={
            isAuthenticated ? <Home /> : <Navigate to="/login" replace />
          }
        />

        {/* Auth routes */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onSignup={handleLogin} />} />

        {/* Protected routes */}
        <Route
          path="/disease-prediction"
          element={
            <RequireAuth>
              <DiseasePrediction />
            </RequireAuth>
          }
        />
        <Route
          path="/bmi-calculator"
          element={
            <RequireAuth>
              <BMICalculator />
            </RequireAuth>
          }
        />
        <Route
          path="/report-analysis"
          element={
            <RequireAuth>
              <ReportAnalysis />
            </RequireAuth>
          }
        />
        <Route
          path="/reminders"
          element={
            <RequireAuth>
              <Reminders />
            </RequireAuth>
          }
        />
      </Routes>
    </Layout>
  );
}

export default App;
