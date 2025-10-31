// src/pages/UserPage.jsx
import React, { useEffect, useState } from "react";
import "../styles/UserPage.css";
import AddUserForm from "../components/AddUserForm";
import UserList from "../components/UserList";
import userService from "../api/userService";

const UserPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await userService.getUsers();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  const handleAddUser = async (newUser) => {
    const user = await userService.addUser(newUser);
    setUsers((prev) => [...prev, user]);
  };

  const handleDeleteUser = async (id) => {
    await userService.deleteUser(id);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <div className="user-page">
      <h2>User Management</h2>
      <AddUserForm addUser={handleAddUser} />
      <UserList users={users} deleteUser={handleDeleteUser} />
    </div>
  );
};

export default UserPage;
