import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/GuestChatPage.css'; // Ensure this path is correct

const GuestChatPage = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await axios.get('http://localhost:5000/messages', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setMessages(response.data);
        }
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();
  }, []);

  return (
    <div className="guest-chat-container">
      <div className="guest-chat-window">
        {messages.map((message) => (
          <div key={message._id} className="guest-message">
            <strong>{message.user}:</strong> {message.text}
            <span className="timestamp">{new Date(message.timestamp).toLocaleTimeString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuestChatPage;
