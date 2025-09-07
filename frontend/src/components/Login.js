import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    setLoading(true);
    try {
      await api.post('/auth/login', form);
      setMsg({ type: 'success', text: 'Logged in successfully' });
      setTimeout(() => navigate('/dashboard', { replace: true }), 400);
    } catch (err) {
      const text = err?.response?.data?.message || 'Unable to login';
      setMsg({ type: 'error', text });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      {msg.text ? <div className={msg.type === 'error' ? 'error' : 'success'}>{msg.text}</div> : null}
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="pwd">Password</label>
        <input
          id="pwd"
          type="password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          placeholder="Your password"
          autoComplete="current-password"
          minLength={6}
          required
        />
      </div>
      <button className="button" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      <div className="actions">
        <span className="helper">No account?</span>
        <Link to="/register">Create one</Link>
      </div>
    </form>
  );
}