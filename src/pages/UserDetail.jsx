import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import userService from '../api/userService';
import './UserDetail.css';

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const data = await userService.getUserById(parseInt(id));
    setUser(data);
  };

  if (!user) {
    return <p>Loading user details...</p>;
  }

  return (
    <div className="user-detail">
      <h2>User Detail</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>

      <Link to="/users" className="back-link">← Back to Users</Link>
    </div>
  );
};

export default UserDetail;
