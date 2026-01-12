import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const StudentDashboard = () => {
  const [matches, setMatches] = useState([]);
  const [activities, setActivities] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const token = localStorage.getItem('token');
    try {
      // Fetch matches
      const matchesRes = await fetch(`${API_URL}/matches`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const matchesData = await matchesRes.json();
      setMatches(matchesData);

      // Fetch activities
      const activitiesRes = await fetch(`${API_URL}/activities`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const activitiesData = await activitiesRes.json();
      setActivities(activitiesData);

      // Fetch projects
      const projectsRes = await fetch(`${API_URL}/projects/my-projects`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const projectsData = await projectsRes.json();
      setProjects(projectsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMyFriend = () => {
    const activeMatch = matches.find(m => m.status === 'active');
    if (!activeMatch) return null;
    
    const user = JSON.parse(localStorage.getItem('user'));
    return activeMatch.student1._id === user.id ? activeMatch.student2 : activeMatch.student1;
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  const myFriend = getMyFriend();

  return (
    <div className="dashboard student-dashboard">
      <h1>Öğrenci Paneli</h1>
      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Eşleştiğim Arkadaşım</h2>
          {myFriend ? (
            <div className="friend-card">
              <h3>{myFriend.name}</h3>
              <p><strong>Ülke:</strong> {myFriend.country}</p>
              <p><strong>Ana Dil:</strong> {myFriend.nativeLanguage}</p>
              <p><strong>Öğrenmek İstediği Dil:</strong> {myFriend.learningLanguage}</p>
              <Link to="/my-friend" className="btn-primary">Detayları Gör</Link>
              <Link to="/messages" className="btn-secondary">Mesajlaş</Link>
            </div>
          ) : (
            <p>Henüz eşleşme yapılmamış. Admin tarafından eşleştirilmeyi bekliyorsunuz.</p>
          )}
        </div>

        <div className="dashboard-section">
          <h2>Aktivitelerim</h2>
          {activities.length > 0 ? (
            <div className="activities-list">
              {activities.slice(0, 3).map(activity => (
                <div key={activity._id} className="activity-card">
                  <h4>{activity.title}</h4>
                  <p>{new Date(activity.date).toLocaleDateString('tr-TR')}</p>
                  <p>{activity.location}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>Henüz aktivite yok</p>
          )}
          <Link to="/activities" className="btn-primary">Tüm Aktiviteler</Link>
        </div>

        <div className="dashboard-section">
          <h2>Projelerim</h2>
          {projects.length > 0 ? (
            <div className="projects-list">
              {projects.slice(0, 3).map(project => (
                <div key={project._id} className="project-card">
                  <h4>{project.title}</h4>
                  <p>Durum: {project.status}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>Henüz proje yok</p>
          )}
          <Link to="/projects" className="btn-primary">Tüm Projeler</Link>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
