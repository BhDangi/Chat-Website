import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/WelcomePage.css'; // Import the CSS file

const WelcomePage = () => {
  const navigate = useNavigate();

  const handleGoAsUser = () => {
    navigate('/login');
  };

  const handleGoAsGuest = () => {
    navigate('/guest-chat');
  };

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1>Welcome to Our Chat App</h1>
        <p>Choose how you want to proceed:</p>
        <div className="button-group">
          <button className="welcome-button" onClick={handleGoAsUser}>Go as User</button>
          <button className="welcome-button" onClick={handleGoAsGuest}>Go as Guest</button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
