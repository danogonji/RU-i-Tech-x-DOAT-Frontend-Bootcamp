import React, { createContext, useContext, useState } from 'react';
import mockUsers from '../data/mockUsers';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null);

  const login = (email, password) => {
    const foundUser = mockUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      alert('Invalid credentials. Please try again.');
      return;
    }

    const loggedUser = { id: foundUser.id, name: foundUser.name, email: foundUser.email, role: foundUser.role };
    setUser(loggedUser);
    localStorage.setItem('user', JSON.stringify(loggedUser));
  };

  const register = (email, password) => {
    const exists = mockUsers.some((u) => u.email === email);
    if (exists) {
      alert('User already exists.');
      return;
    }

    const newUser = {
      id: Date.now(),
      name: email.split('@')[0],
      email,
      password,
      role: 'user',
    };
    mockUsers.push(newUser);

    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
