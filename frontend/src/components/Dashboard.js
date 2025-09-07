import React, { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState('');
  const [time, setTime] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await api.get('/auth/me');
        if (isMounted) setUser(res.data?.user);
      } catch {
        // ignore, ProtectedRoute handles redirect
      }
    })();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  async function logout() {
    try {
      await api.post('/auth/logout');
      navigate('/login', { replace: true });
    } catch {
      setMsg('Failed to logout');
    }
  }

  function formatDate(d) {
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
  }

  return (
    <div style={{ padding: '1.5rem' }}>
      {msg ? (
        <div className="error" style={{ marginBottom: '1rem' }}>{msg}</div>
      ) : null}

      {/* Greeting */}
      <h2 style={{ marginTop: 0 }}>👋 Welcome, {user?.email?.split('@')[0]}</h2>
      <p style={{ color: '#6b7280' }}>{formatDate(time)}</p>

      {/* Profile Card */}
      <div style={{
        marginTop: '1rem',
        background: '#0b1220',
        border: '1px solid #1f2937',
        borderRadius: 10,
        padding: '1rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <img
          src={`https://api.dicebear.com/7.x/identicon/svg?seed=${user?.email}`}
          alt="avatar"
          style={{ width: 60, height: 60, borderRadius: '50%' }}
        />
        <div>
          <div style={{ fontWeight: 600, fontSize: 18 }}>{user?.email}</div>
          <div style={{ color: '#9ca3af', fontSize: 14 }}>Role: User</div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
        <div style={{ flex: 1, background: '#1f2937', padding: '1rem', borderRadius: 8 }}>
          <div style={{ color: '#9ca3af', fontSize: 12 }}>Account Created</div>
          <div style={{ fontWeight: 600 }}>{formatDate(new Date())}</div>
        </div>
        <div style={{ flex: 1, background: '#1f2937', padding: '1rem', borderRadius: 8 }}>
          <div style={{ color: '#9ca3af', fontSize: 12 }}>Last Login</div>
          <div style={{ fontWeight: 600 }}>{formatDate(new Date())}</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ marginTop: '1.5rem' }}>
        <h3 style={{ marginBottom: '0.5rem' }}>📜 Recent Activity</h3>
        <ul style={{ background: '#111827', padding: '1rem', borderRadius: 8 }}>
          <li>✅ Logged in successfully at {formatDate(new Date())}</li>
          <li>📧 Registered with email {user?.email}</li>
          <li>🔒 Secure session active</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
        <button className="button">Edit Profile</button>
        <button className="button">Settings</button>
        <button className="button">Support</button>
        <button className="button" style={{ background: '#ef4444' }} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
