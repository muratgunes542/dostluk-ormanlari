import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const MessageThread = () => {
  const { matchId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState({ subject: '', content: '' });
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (matchId) {
      fetchMessages();
    }
  }, [matchId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchMessages = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_URL}/messages/match/${matchId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setMessages(data.reverse());
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const userId = JSON.parse(localStorage.getItem('user')).id;

    try {
      // Get receiver ID from match
      const matchRes = await fetch(`${API_URL}/matches`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const matches = await matchRes.json();
      const match = matches.find(m => m._id === matchId);
      const receiverId = match.student1._id === userId ? match.student2._id : match.student1._id;

      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          receiverId,
          matchId,
          subject: newMessage.subject,
          content: newMessage.content
        })
      });

      if (response.ok) {
        setNewMessage({ subject: '', content: '' });
        fetchMessages();
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  const userId = JSON.parse(localStorage.getItem('user')).id;

  return (
    <div className="message-thread">
      <div className="messages-container">
        {messages.map(message => (
          <div
            key={message._id}
            className={`message ${message.sender._id === userId ? 'sent' : 'received'}`}
          >
            <div className="message-header">
              <strong>{message.sender.name}</strong>
              <span>{new Date(message.createdAt).toLocaleString('tr-TR')}</span>
            </div>
            {message.subject && <div className="message-subject">{message.subject}</div>}
            <div className="message-content">{message.content}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="message-form">
        <input
          type="text"
          placeholder="Konu (opsiyonel)"
          value={newMessage.subject}
          onChange={(e) => setNewMessage({ ...newMessage, subject: e.target.value })}
        />
        <textarea
          placeholder="Mesajınızı yazın..."
          value={newMessage.content}
          onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
          required
          rows="3"
        />
        <button type="submit" className="btn-primary">Gönder</button>
      </form>
    </div>
  );
};

export default MessageThread;
