import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-container">
      <h1>Welcome to the Language Learning App</h1>
      <div className="language-list">
        <Link to="/quiz" className="language-option">Start Quiz</Link>
        <Link to="/grammar" className="language-option">Grammar Lessons</Link>
        <Link to="/login" className="language-option">Login</Link>
        <Link to="/signup" className="language-option">Sign Up</Link>
      </div>
    </div>
  );
};

export default HomePage;
