import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const MyFriend = () => {
  const [friend, setFriend] = useState(null);
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFriendInfo();
  }, []);

  const fetchFriendInfo = async () => {
    const token = localStorage.getItem('token');
    const userId = JSON.parse(localStorage.getItem('user')).id;

    try {
      const response = await fetch(`${API_URL}/matches`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const matches = await response.json();
      const activeMatch = matches.find(m => m.status === 'active');
      
      if (activeMatch) {
        setMatch(activeMatch);
        const friendData = activeMatch.student1._id === userId 
          ? activeMatch.student2 
          : activeMatch.student1;
        setFriend(friendData);
      }
    } catch (error) {
      console.error('Error fetching friend info:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  if (!friend) {
    return (
      <div className="my-friend-page">
        <h1>Arkadaşım</h1>
        <p>Henüz eşleşme yapılmamış. Admin tarafından eşleştirilmeyi bekliyorsunuz.</p>
      </div>
    );
  }

  return (
    <div className="my-friend-page">
      <h1>Arkadaşım</h1>
      <div className="friend-profile">
        <div className="friend-header">
          <h2>{friend.name}</h2>
          <Link to="/messages" className="btn-primary">Mesajlaş</Link>
        </div>
        
        <div className="friend-details">
          <div className="detail-item">
            <strong>Ülke:</strong> {friend.country}
          </div>
          <div className="detail-item">
            <strong>Yaş:</strong> {friend.age}
          </div>
          <div className="detail-item">
            <strong>Ana Dil:</strong> {friend.nativeLanguage}
          </div>
          <div className="detail-item">
            <strong>Öğrenmek İstediği Dil:</strong> {friend.learningLanguage}
          </div>
          <div className="detail-item">
            <strong>Dil Seviyesi:</strong> {friend.languageLevel}
          </div>
          <div className="detail-item">
            <strong>Sınıf:</strong> {friend.grade}
          </div>
          {friend.interests && friend.interests.length > 0 && (
            <div className="detail-item">
              <strong>İlgi Alanları:</strong>
              <div className="interests">
                {friend.interests.map((interest, index) => (
                  <span key={index} className="interest-tag">{interest}</span>
                ))}
              </div>
            </div>
          )}
          {friend.bio && (
            <div className="detail-item">
              <strong>Biyografi:</strong>
              <p>{friend.bio}</p>
            </div>
          )}
        </div>

        <div className="friend-actions">
          <Link to="/projects" className="btn-secondary">Birlikte Projeler</Link>
          <Link to="/activities" className="btn-secondary">Etkinlikler</Link>
        </div>
      </div>
    </div>
  );
};

export default MyFriend;
