import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/ChatPage.css'; // Ensure this CSS file is imported

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [user, setUser] = useState('');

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

    const getUserFromToken = () => {
      const token = localStorage.getItem('token');
      if (token) {
        const decodedToken = JSON.parse(atob(token.split('.')[1]));
        setUser(decodedToken.username); // Extract username from token
      }
    };

    fetchMessages();
    getUserFromToken();
  }, []);

  const handleSendMessage = async () => {
    if (inputMessage.trim()) {
      const token = localStorage.getItem('token');

      try {
        const response = await axios.post('http://localhost:5000/messages', {
          user,
          text: inputMessage,
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setMessages([...messages, response.data]);
        setInputMessage('');
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-window">
        {messages.map((message) => (
          <div key={message._id} className={`message ${message.user === user ? 'my-message' : 'other-message'}`}>
            <strong>{message.user}:</strong> {message.text}
            <span className="timestamp">{new Date(message.timestamp).toLocaleTimeString()}</span>
          </div>
        ))}
      </div>
      <div className="message-input">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );
};

export default ChatPage;
