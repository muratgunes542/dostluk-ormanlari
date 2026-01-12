import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const token = localStorage.getItem('token');
    try {
      const [statsRes, usersRes] = await Promise.all([
        fetch(`${API_URL}/admin/stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${API_URL}/admin/users/pending`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      const statsData = await statsRes.json();
      const usersData = await usersRes.json();

      setStats(statsData);
      setPendingUsers(usersData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveUser = async (userId) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_URL}/admin/users/${userId}/approve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchDashboardData();
      }
    } catch (error) {
      console.error('Error approving user:', error);
    }
  };

  const handleRejectUser = async (userId) => {
    const token = localStorage.getItem('token');
    if (!window.confirm('Bu kullanıcıyı reddetmek istediğinize emin misiniz?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/admin/users/${userId}/reject`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchDashboardData();
      }
    } catch (error) {
      console.error('Error rejecting user:', error);
    }
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="dashboard admin-dashboard">
      <h1>Yönetici Paneli</h1>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Toplam Kullanıcı</h3>
            <p className="stat-number">{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Öğrenciler</h3>
            <p className="stat-number">{stats.totalStudents}</p>
          </div>
          <div className="stat-card">
            <h3>Okullar</h3>
            <p className="stat-number">{stats.totalSchools}</p>
          </div>
          <div className="stat-card">
            <h3>Bekleyen Başvurular</h3>
            <p className="stat-number">{stats.pendingUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Aktif Eşleşmeler</h3>
            <p className="stat-number">{stats.activeMatches}</p>
          </div>
          <div className="stat-card">
            <h3>Yaklaşan Etkinlikler</h3>
            <p className="stat-number">{stats.upcomingActivities}</p>
          </div>
          <div className="stat-card">
            <h3>Bekleyen Projeler</h3>
            <p className="stat-number">{stats.pendingProjects}</p>
          </div>
          <div className="stat-card">
            <h3>Açık Sorunlar</h3>
            <p className="stat-number">{stats.openIssues}</p>
          </div>
        </div>
      )}

      <div className="admin-sections">
        <div className="admin-section">
          <h2>Bekleyen Başvurular</h2>
          {pendingUsers.length > 0 ? (
            <div className="pending-users">
              {pendingUsers.map(user => (
                <div key={user._id} className="user-card">
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                  <p>Tip: {user.userType}</p>
                  <div className="user-actions">
                    <button
                      onClick={() => handleApproveUser(user._id)}
                      className="btn-success"
                    >
                      Onayla
                    </button>
                    <button
                      onClick={() => handleRejectUser(user._id)}
                      className="btn-danger"
                    >
                      Reddet
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>Bekleyen başvuru yok</p>
          )}
        </div>

        <div className="admin-section">
          <h2>Hızlı Erişim</h2>
          <div className="quick-links">
            <Link to="/admin/users" className="btn-primary">Kullanıcı Yönetimi</Link>
            <Link to="/admin/matches" className="btn-primary">Eşleştirme Yönetimi</Link>
            <Link to="/admin/activities" className="btn-primary">Etkinlik Yönetimi</Link>
            <Link to="/admin/projects" className="btn-primary">Proje Yönetimi</Link>
            <Link to="/admin/issues" className="btn-primary">Sorun Bildirimleri</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
