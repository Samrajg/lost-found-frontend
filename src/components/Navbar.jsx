import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';
import logo from '../assets/ChatGPT Image Apr 28, 2026, 10_10_17 PM.png';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-navy text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <Link to={user.role === 'admin' ? '/admin' : '/'} className="flex items-center space-x-2">
              <img src={logo} alt="Lost & Found Logo" className="h-10 w-auto rounded-full object-cover" />
              <span className="font-bold text-xl tracking-wide hidden sm:block">Campus L&F</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {user.role === 'admin' ? (
                <>
                  <Link to="/admin" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">Dashboard</Link>
                  <Link to="/admin/items" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">Manage Items</Link>
                  <Link to="/admin/claims" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">Manage Claims</Link>
                </>
              ) : (
                <>
                  <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">Home</Link>
                  <Link to="/my-claims" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">My Claims</Link>
                </>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-slate-300">
              <UserIcon className="w-4 h-4" />
              <span>{user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
