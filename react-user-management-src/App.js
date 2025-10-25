import React, { useState } from 'react';

// import components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';

//import styles
import './App.css';

function App() {
  const [users, setUsers] = useState([]);

  // function to add new user
  const addUser = (user) => setUsers([...users, user]);

  // function to delete user
  const deleteUser = (index) => setUsers(users.filter((_, i) => i !== index));
  
  return (
    <div className="app-container">
      <Sidebar />

      <div className="main-content">
        <Navbar />
        <Dashboard users={users} addUser={addUser} deleteUser={deleteUser} />
      </div>
      
    </div>
  );
}

export default App;
