import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const SchoolDashboard = () => {
  const [students, setStudents] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const token = localStorage.getItem('token');
    const userId = JSON.parse(localStorage.getItem('user')).id;

    try {
      // Fetch school's students
      const studentsRes = await fetch(`${API_URL}/users/all`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const allUsers = await studentsRes.json();
      const schoolStudents = allUsers.filter(user => 
        user.userType === 'student' && user.school === userId
      );
      setStudents(schoolStudents);

      // Fetch activities created by school
      const activitiesRes = await fetch(`${API_URL}/activities`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const allActivities = await activitiesRes.json();
      const schoolActivities = allActivities.filter(activity => 
        activity.createdBy && activity.createdBy._id === userId
      );
      setActivities(schoolActivities);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="dashboard school-dashboard">
      <h1>Okul Paneli</h1>
      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Öğrencilerim</h2>
          {students.length > 0 ? (
            <div className="students-list">
              {students.map(student => (
                <div key={student._id} className="student-card">
                  <h4>{student.name}</h4>
                  <p>{student.email}</p>
                  <p>Sınıf: {student.grade}</p>
                  <p>Ülke: {student.country}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>Henüz öğrenci yok</p>
          )}
        </div>

        <div className="dashboard-section">
          <h2>Oluşturduğum Etkinlikler</h2>
          {activities.length > 0 ? (
            <div className="activities-list">
              {activities.slice(0, 5).map(activity => (
                <div key={activity._id} className="activity-card">
                  <h4>{activity.title}</h4>
                  <p>{new Date(activity.date).toLocaleDateString('tr-TR')}</p>
                  <p>{activity.location}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>Henüz etkinlik oluşturulmamış</p>
          )}
          <Link to="/activities" className="btn-primary">Tüm Etkinlikler</Link>
        </div>

        <div className="dashboard-section">
          <h2>İstatistikler</h2>
          <div className="stats">
            <p><strong>Toplam Öğrenci:</strong> {students.length}</p>
            <p><strong>Toplam Etkinlik:</strong> {activities.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolDashboard;
