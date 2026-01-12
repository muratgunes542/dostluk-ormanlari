import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const MessageList = () => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_URL}/messages/conversations`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setConversations(data);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="message-list">
      <h2>Mesajlarım</h2>
      {conversations.length > 0 ? (
        <div className="conversations">
          {conversations.map(conv => {
            const friend = conv.match.student1._id === JSON.parse(localStorage.getItem('user')).id
              ? conv.match.student2
              : conv.match.student1;
            
            return (
              <Link
                key={conv._id}
                to={`/messages/${conv._id}`}
                className="conversation-item"
              >
                <div className="conversation-header">
                  <h3>{friend.name}</h3>
                  {conv.unreadCount > 0 && (
                    <span className="unread-badge">{conv.unreadCount}</span>
                  )}
                </div>
                {conv.lastMessage && (
                  <p className="last-message">{conv.lastMessage.content.substring(0, 50)}...</p>
                )}
              </Link>
            );
          })}
        </div>
      ) : (
        <p>Henüz mesajınız yok</p>
      )}
    </div>
  );
};

export default MessageList;
