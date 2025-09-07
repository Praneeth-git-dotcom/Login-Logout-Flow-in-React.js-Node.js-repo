import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <div className="topbar">
        <div className="brand">
          <span className="brand-dot" />
          <span>AuthKit</span>
        </div>
        <div>
          <Link to="/login">Login</Link>
          <span style={{ margin: '0 8px', color: '#6b7280' }}>/</span>
          <Link to="/register">Register</Link>
        </div>
      </div>

      <div className="container">
        <div className="card">
          <div className="card-header">
            <h1 className="card-title">Welcome</h1>
            <p className="card-subtitle">Secure session-based authentication</p>
          </div>
          <div className="card-body">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
