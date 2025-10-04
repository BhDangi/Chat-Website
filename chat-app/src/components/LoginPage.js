import React, { useState } from 'react';
import axios from 'axios';
import '../styles/LoginPage.css'; // Import the CSS file

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    axios.post('http://localhost:5000/login', { username, password })
      .then(response => {
        if (response.data.success) {
          localStorage.setItem('token', response.data.token); // Save the token
          window.location.href = '/chat'; // Redirect to chat page
        } else {
          alert('Invalid username or password');
        }
      })
      .catch(error => {
        console.error('Error logging in:', error);
      });
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <h2>Login</h2>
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
        <div className="button-group">
          <button className="login-button" onClick={handleLogin}>Login</button>
          <button className="register-button" onClick={() => window.location.href = '/register'}>Register</button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
