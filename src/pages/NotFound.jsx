import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-container">
      <h1>404</h1>
      <h3>Page Not Found</h3>
      <p>The page you're looking for doesn't exist or has been moved.</p>

      <Link to="/" className="home-link">
        ← Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
