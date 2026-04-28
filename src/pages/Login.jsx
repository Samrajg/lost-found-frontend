import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Lock, User } from 'lucide-react';
import logo from '../assets/ChatGPT Image Apr 28, 2026, 10_10_17 PM.png';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // --- MOCK CREDENTIALS BYPASS ---
    if (identifier === 'admin12' && password === '1234') {
      const mockAdmin = { id: 1, name: 'Admin User', email: 'admin@college.edu', role: 'admin' };
      login(mockAdmin, 'mock-admin-token');
      navigate('/admin');
      return;
    }

    if (identifier === 'user12' && password === '1234') {
      const mockUser = { id: 2, name: 'Student User', email: 'student@college.edu', role: 'student' };
      login(mockUser, 'mock-student-token');
      navigate('/');
      return;
    }
    // ---------------------------------
    
    try {
      // Normal backend login attempt
      const response = await api.post('/auth/login', { email: identifier, password });
      
      const { token, user } = response.data;
      
      login(user, token);
      
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error('Login error', err);
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-crisp-white">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
        <div className="text-center mb-8 flex flex-col items-center">
          <img src={logo} alt="App Logo" className="h-20 w-20 rounded-full object-cover mb-4 shadow-sm border border-slate-200" />
          <h1 className="text-3xl font-bold text-navy mb-2">Welcome Back</h1>
          <p className="text-slate-blue">Sign in to the Lost & Found App</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        {/* Demo Credentials Info Box */}
        <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600">
          <p className="font-semibold text-navy mb-1">Demo Credentials:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Admin: <span className="font-mono text-navy font-bold">admin12</span> / <span className="font-mono text-navy font-bold">1234</span></li>
            <li>Student: <span className="font-mono text-navy font-bold">user12</span> / <span className="font-mono text-navy font-bold">1234</span></li>
          </ul>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy mb-1">Username or Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-slate-blue" />
              </div>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-navy focus:border-navy bg-crisp-white"
                placeholder="admin12 or student@college.edu"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-blue" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-navy focus:border-navy bg-crisp-white"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-navy hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy transition-colors disabled:opacity-70"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-blue">
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-navy hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
