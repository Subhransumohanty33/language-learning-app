import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Language Learning</Link>
      </div>
      <div className="nav-links">
        <Link to="/login">Login</Link>
        <Link to="/signup">Sign Up</Link>
        <Link to="/grammar">Grammar</Link>
        <Link to="/quiz">Quiz</Link>
      </div>
    </nav>
  );
};

export default Navbar;
