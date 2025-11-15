// src/pages/SignUp.js
import React from 'react';
import SignUpForm from '../components/SignUpForm';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
  const navigate = useNavigate();

  const handleSignUp = (user) => {
    console.log('User Signed Up:', user); // You can replace this with actual sign-up logic.
    navigate('/login');
  };

  return (
    <div>
      <h1>Create a New Account</h1>
      <SignUpForm onSignUp={handleSignUp} />
    </div>
  );
};

export default SignUp;
