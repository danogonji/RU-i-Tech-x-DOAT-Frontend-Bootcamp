import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import StatsCard from "../components/StatsCard";
import "../styles/Dashboard.css";

const Dashboard = ({ users }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const mockStats = [
    { title: "Total Users", value: users?.length || 0 },
    { title: "Active Users", value: 12 },
    { title: "Pending Requests", value: 3 },
    { title: "Admins", value: 2 },
  ];

  const recentUpdates = [
    { id: 1, text: "New user registered", time: "2 hours ago" },
    { id: 2, text: "Admin approved a request", time: "5 hours ago" },
    { id: 3, text: "2 users deactivated", time: "1 day ago" },
  ];

  return (
    <div className="dashboard-container">
      <h2>Dashboard Overview</h2>

      {/* Stats Section */}
      <div className="stats-container">
        {mockStats.map((stat, index) => (
          <StatsCard key={index} title={stat.title} value={stat.value} />
        ))}
      </div>

      {/* Latest Updates */}
      <div className="latest-updates">
        <h3>Latest Updates</h3>
        <ul>
          {recentUpdates.map((update) => (
            <li key={update.id}>
              <span>{update.text}</span>
              <small>{update.time}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
