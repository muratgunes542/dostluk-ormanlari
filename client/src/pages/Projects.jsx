import React, { useState, useEffect } from 'react';
import ProjectForm from '../components/Projects/ProjectForm';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [activeMatch, setActiveMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('my'); // 'my' or 'gallery'

  useEffect(() => {
    fetchProjects();
    fetchActiveMatch();
  }, [viewMode]);

  const fetchActiveMatch = async () => {
    const token = localStorage.getItem('token');
    const userId = JSON.parse(localStorage.getItem('user')).id;

    try {
      const response = await fetch(`${API_URL}/matches`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const matches = await response.json();
      const match = matches.find(m => m.status === 'active');
      setActiveMatch(match);
    } catch (error) {
      console.error('Error fetching match:', error);
    }
  };

  const fetchProjects = async () => {
    const token = localStorage.getItem('token');
    try {
      let url;
      if (viewMode === 'my') {
        url = `${API_URL}/projects/my-projects`;
      } else {
        url = `${API_URL}/projects/approved`;
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProjectCreated = () => {
    setShowForm(false);
    fetchProjects();
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="projects-page">
      <div className="page-header">
        <h1>Projeler</h1>
        <div className="view-toggle">
          <button
            className={viewMode === 'my' ? 'active' : ''}
            onClick={() => setViewMode('my')}
          >
            Projelerim
          </button>
          <button
            className={viewMode === 'gallery' ? 'active' : ''}
            onClick={() => setViewMode('gallery')}
          >
            Proje Galerisi
          </button>
        </div>
      </div>

      {viewMode === 'my' && activeMatch && (
        <div className="project-actions">
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? 'İptal' : 'Yeni Proje Oluştur'}
          </button>
        </div>
      )}

      {showForm && activeMatch && (
        <div className="project-form-container">
          <h2>Yeni Proje Oluştur</h2>
          <ProjectForm matchId={activeMatch._id} onSuccess={handleProjectCreated} />
        </div>
      )}

      <div className="projects-list">
        {projects.length > 0 ? (
          projects.map(project => (
            <div key={project._id} className="project-card">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-meta">
                <span>Durum: {project.status}</span>
                <span>{new Date(project.createdAt).toLocaleDateString('tr-TR')}</span>
              </div>
              {project.images && project.images.length > 0 && (
                <div className="project-images">
                  {project.images.map((img, index) => (
                    <img key={index} src={img} alt={`${project.title} ${index + 1}`} />
                  ))}
                </div>
              )}
              <div className="project-content">
                {project.content.split('\n').map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p>Henüz proje yok</p>
        )}
      </div>
    </div>
  );
};

export default Projects;
