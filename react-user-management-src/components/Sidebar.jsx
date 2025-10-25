import React from 'react';
import './Sidebar.css';


const Sidebar = () => {

    return (
        <aside className="sidebar">
            <h2>Dashboard</h2>

            <ul className="sidebar-nav">
                <li className="sidebar-nav-item active">Home</li>
                <li className="sidebar-nav-item">Profile</li>
                <li className="sidebar-nav-item">Users</li>
                <li className="sidebar-nav-item">Settings</li>
                <li className="sidebar-nav-item">Logout</li>
            </ul>
        </aside>
    );
};

export default Sidebar;