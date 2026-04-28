import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Public Pages
import Login from './pages/Login';
import Signup from './pages/Signup';

// Student Pages
import Home from './pages/Home';
import ItemDetails from './pages/ItemDetails';
import MyClaims from './pages/MyClaims';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import ManageItems from './pages/ManageItems';
import ManageClaims from './pages/ManageClaims';
import Users from './pages/Users';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-crisp-white">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Student Routes */}
              <Route element={<ProtectedRoute role="student" />}>
                <Route path="/" element={<Home />} />
                <Route path="/item/:id" element={<ItemDetails />} />
                <Route path="/my-claims" element={<MyClaims />} />
              </Route>

              {/* Admin Routes */}
              <Route element={<ProtectedRoute role="admin" />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/items" element={<ManageItems />} />
                <Route path="/admin/claims" element={<ManageClaims />} />
                <Route path="/admin/users" element={<Users />} />
              </Route>
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
