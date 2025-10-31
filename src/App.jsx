import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// context
import { useAuth } from './context/AuthContext';

// layout
import Layout from './layouts/DashboardLayout';

// pages
import Dashboard from './pages/Dashboard';
import UserPage from './pages/UserPage';
import Login from './pages/Login';
import Register from './pages/Register';
// import UserAPI from './pages/UserAPI';

// user service
import userService from './api/userService';

// styles
import './styles/App.css';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Load mock users initially
    const fetchUsers = async () => {
      const data = await userService.getUsers();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  const addUser = async (newUser) => {
    const addedUser = await userService.addUser(newUser);
    setUsers((prev) => [...prev, addedUser]);
  };

  const deleteUser = async (id) => {
    await userService.deleteUser(id);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard users={users} />} />
            <Route
              path="users"
              element={<UserPage users={users} addUser={addUser} deleteUser={deleteUser} />}
            />
          </Route>

          {/* User API Page */}
          {/* <Route path="/userapi" element={<UserAPI />} /> */}

          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
