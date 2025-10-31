import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <h2>Admin Panel</h2>

      <ul className="sidebar-nav">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'sidebar-nav-item active' : 'sidebar-nav-item'
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive ? 'sidebar-nav-item active' : 'sidebar-nav-item'
            }
          >
            Users
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? 'sidebar-nav-item active' : 'sidebar-nav-item'
            }
          >
            Profile
          </NavLink>
        </li>

        {/* <li>
            <NavLink to="/userapi" 
            className="sidebar-nav-item">
                UserAPI Demo
            </NavLink>
        </li> */}

        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? 'sidebar-nav-item active' : 'sidebar-nav-item'
            }
          >
            Settings
          </NavLink>
        </li>

        <li>
          <button className="sidebar-nav-item logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
