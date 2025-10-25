import React from 'react';
import './UserList.css';

const UserList = ({ users, deleteUser }) => {
    return (
        <div>
            <h2>User List</h2>

            <table className="user-table">
                <thead> 
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    { users.length > 0 ? (
                        users.map((user, index) => (
                            <tr key={index}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <button onClick={() => deleteUser(index)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="2">No users available</td>
                        </tr>
                    )}
                </tbody>

            </table>    
        </div>
    );
};

export default UserList;