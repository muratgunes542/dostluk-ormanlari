import React, { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'tree_planting', 'social', 'educational'

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      
      const response = await fetch(`${API_URL}/activities`, { headers });
      const data = await response.json();
      setActivities(data);
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinActivity = async (activityId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Etkinliğe katılmak için giriş yapmalısınız');
      return;
    }

    try {
      // Note: This endpoint needs to be implemented in the backend
      const response = await fetch(`${API_URL}/activities/${activityId}/join`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert('Etkinliğe başarıyla katıldınız!');
        fetchActivities();
      } else {
        const data = await response.json();
        alert(data.message || 'Etkinliğe katılamadınız');
      }
    } catch (error) {
      console.error('Error joining activity:', error);
      alert('Bir hata oluştu');
    }
  };

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(a => a.type === filter);

  const getActivityTypeLabel = (type) => {
    const labels = {
      'tree_planting': 'Fidan Dikim',
      'social': 'Sosyal',
      'educational': 'Eğitim',
      'other': 'Diğer'
    };
    return labels[type] || type;
  };

  const getStatusLabel = (status) => {
    const labels = {
      'upcoming': 'Yaklaşan',
      'ongoing': 'Devam Ediyor',
      'completed': 'Tamamlandı',
      'cancelled': 'İptal Edildi'
    };
    return labels[status] || status;
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="activities-page">
      <h1>Aktiviteler</h1>
      
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          Tümü
        </button>
        <button 
          className={filter === 'tree_planting' ? 'active' : ''}
          onClick={() => setFilter('tree_planting')}
        >
          Fidan Dikim
        </button>
        <button 
          className={filter === 'social' ? 'active' : ''}
          onClick={() => setFilter('social')}
        >
          Sosyal
        </button>
        <button 
          className={filter === 'educational' ? 'active' : ''}
          onClick={() => setFilter('educational')}
        >
          Eğitim
        </button>
      </div>

      <div className="activities-list">
        {filteredActivities.length > 0 ? (
          filteredActivities.map(activity => (
            <div key={activity._id} className="activity-card">
              <div className="activity-header">
                <h3>{activity.title}</h3>
                <span className="activity-type">{getActivityTypeLabel(activity.type)}</span>
              </div>
              <p className="activity-description">{activity.description}</p>
              <div className="activity-details">
                <p><strong>Tarih:</strong> {new Date(activity.date).toLocaleDateString('tr-TR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</p>
                <p><strong>Yer:</strong> {activity.location}</p>
                <p><strong>Durum:</strong> {getStatusLabel(activity.status)}</p>
                {activity.createdBy && (
                  <p><strong>Oluşturan:</strong> {activity.createdBy.name}</p>
                )}
                {activity.participants && activity.participants.length > 0 && (
                  <p><strong>Katılımcılar:</strong> {activity.participants.length}</p>
                )}
              </div>
              {activity.status === 'upcoming' && (
                <button 
                  className="btn-primary"
                  onClick={() => handleJoinActivity(activity._id)}
                >
                  Katıl
                </button>
              )}
            </div>
          ))
        ) : (
          <p>Henüz aktivite yok</p>
        )}
      </div>
    </div>
  );
};

export default Activities;
