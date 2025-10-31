import React, { useState } from 'react';
import "../styles/AddUserForm.css";

const AddUserForm = ({ addUser }) => {
    // useState hook to capture and display state
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    
    // Event handler - form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        //validation
        if (!name || !email) return;

        addUser({ name, email });
        console.log(`User added successfully: "${name}:", " ${email}"`);

        // Clear the form fields after submission
        setName("");
        setEmail("");
    };


    return (
        <form className="add-user-form" onSubmit={handleSubmit}>
            <h3>Add New User</h3>

            {/* Name Input Field */}
            <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            {/* Email Input Field */}
            <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            {/* Submit Button */}
            <button type="submit">Add User</button>


        </form>
    );
};

export default AddUserForm;