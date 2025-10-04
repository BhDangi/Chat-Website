import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ChatPage from './components/ChatPage';
import GuestChatPage from './components/GuestChatPage'; // Add import for GuestChatPage
import WelcomePage from './components/WelcomePage'; // Add import for WelcomePage

const App = () => {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} /> {/* WelcomePage route */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/chat"
          element={isAuthenticated ? <ChatPage /> : <Navigate to="/login" />}
        />
        <Route path="/guest-chat" element={<GuestChatPage />} /> {/* GuestChatPage route */}
        <Route path="*" element={<Navigate to="/" />} /> {/* Redirect to WelcomePage for unknown routes */}
      </Routes>
    </Router>
  );
};

export default App;
