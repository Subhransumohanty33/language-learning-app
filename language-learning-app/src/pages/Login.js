// src/pages/Login.js
import React from 'react';
import LoginForm from '../components/LoginForm';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (user) => {
    console.log('Logged in:', user); // This can be replaced by an authentication logic.
    // Navigate to the home page or any authenticated page
    navigate('/');
  };

  return (
    <div>
      <h1>Login to Your Account</h1>
      <LoginForm onLogin={handleLogin} />
    </div>
  );
};

export default Login;
