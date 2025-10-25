import React from 'react';

// import componenets
import UserList from '../components/UserList.jsx';
import AddUserForm from '../components/AddUserForm';

// import styles
import './Dashboard.css';

const Dashboard = ({ addUser, users, deleteUser }) => {

    return (
        <div className="dashboard">
            <AddUserForm addUser={addUser} />
            <UserList users={users} deleteUser={deleteUser} />
        </div>
    );
};

export default Dashboard;
