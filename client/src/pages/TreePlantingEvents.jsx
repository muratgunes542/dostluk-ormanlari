import React, { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const TreePlantingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      
      const response = await fetch(`${API_URL}/activities`, { headers });
      const data = await response.json();
      const treePlantingEvents = data.filter(a => a.type === 'tree_planting');
      setEvents(treePlantingEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinEvent = async (eventId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Etkinliğe katılmak için giriş yapmalısınız');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/activities/${eventId}/join`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert('Etkinliğe başarıyla katıldınız!');
        fetchEvents();
      } else {
        const data = await response.json();
        alert(data.message || 'Etkinliğe katılamadınız');
      }
    } catch (error) {
      console.error('Error joining event:', error);
      alert('Bir hata oluştu');
    }
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="tree-planting-page">
      <div className="page-header">
        <h1>Fidan Dikim Etkinlikleri</h1>
        <p className="page-subtitle">
          Çevreye katkıda bulunun, birlikte fidan dikelim!
        </p>
      </div>

      <div className="events-list">
        {events.length > 0 ? (
          events.map(event => (
            <div key={event._id} className="event-card">
              <div className="event-header">
                <h3>{event.title}</h3>
                <span className="event-status">
                  {event.status === 'upcoming' ? 'Yaklaşan' : 
                   event.status === 'ongoing' ? 'Devam Ediyor' :
                   event.status === 'completed' ? 'Tamamlandı' : 'İptal Edildi'}
                </span>
              </div>
              <p className="event-description">{event.description}</p>
              <div className="event-details">
                <div className="detail-row">
                  <strong>📅 Tarih:</strong>
                  <span>{new Date(event.date).toLocaleDateString('tr-TR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</span>
                </div>
                <div className="detail-row">
                  <strong>📍 Yer:</strong>
                  <span>{event.location}</span>
                </div>
                {event.createdBy && (
                  <div className="detail-row">
                    <strong>👤 Organizatör:</strong>
                    <span>{event.createdBy.name}</span>
                  </div>
                )}
                {event.participants && event.participants.length > 0 && (
                  <div className="detail-row">
                    <strong>👥 Katılımcılar:</strong>
                    <span>{event.participants.length} kişi</span>
                  </div>
                )}
              </div>
              {event.status === 'upcoming' && (
                <button 
                  className="btn-primary"
                  onClick={() => handleJoinEvent(event._id)}
                >
                  Etkinliğe Katıl
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="no-events">
            <p>Henüz fidan dikim etkinliği yok</p>
            <p>Yakında yeni etkinlikler eklenecek!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TreePlantingEvents;
