import React, { useState } from 'react';
import axios from 'axios';
import '../styles/RegisterPage.css'; // Import the CSS file

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    axios.post('http://localhost:5000/register', { username, password })
      .then(response => {
        if (response.data.success) {
          window.location.href = '/login'; // Redirect to login page
        } else {
          alert('Registration failed');
        }
      })
      .catch(error => {
        console.error('Error registering:', error);
      });
  };

  return (
    <div className="register-container">
      <div className="register-content">
        <h2>Register</h2>
        <div className="input-group">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="register-button" onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
};

export default RegisterPage;
