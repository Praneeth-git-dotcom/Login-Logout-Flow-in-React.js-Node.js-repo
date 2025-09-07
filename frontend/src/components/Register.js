import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      setMsg({ type: 'success', text: 'Account created. Redirecting…' });
      setTimeout(() => navigate('/dashboard', { replace: true }), 400);
    } catch (err) {
      const text = err?.response?.data?.message || 'Unable to register';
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
          placeholder="At least 6 characters"
          autoComplete="new-password"
          minLength={6}
          required
        />
      </div>
      <button className="button" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create account'}</button>
      <div className="actions">
        <span className="helper">Have an account?</span>
        <Link to="/login">Sign in</Link>
      </div>
    </form>
  );
}