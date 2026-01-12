import React, { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const ProjectForm = ({ matchId, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    type: 'blog',
    images: [],
    videos: []
  });
  const [imageUrl, setImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddImage = () => {
    if (imageUrl.trim()) {
      setFormData({
        ...formData,
        images: [...formData.images, imageUrl.trim()]
      });
      setImageUrl('');
    }
  };

  const handleAddVideo = () => {
    if (videoUrl.trim()) {
      setFormData({
        ...formData,
        videos: [...formData.videos, videoUrl.trim()]
      });
      setVideoUrl('');
    }
  };

  const handleRemoveImage = (index) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index)
    });
  };

  const handleRemoveVideo = (index) => {
    setFormData({
      ...formData,
      videos: formData.videos.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_URL}/projects`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          matchId
        })
      });

      const data = await response.json();

      if (response.ok) {
        if (onSuccess) onSuccess();
        setFormData({
          title: '',
          description: '',
          content: '',
          type: 'blog',
          images: [],
          videos: []
        });
      } else {
        alert(data.message || 'Proje oluşturulamadı');
      }
    } catch (error) {
      console.error('Error creating project:', error);
      alert('Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="project-form">
      <div className="form-group">
        <label>Başlık</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Açıklama</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>İçerik</label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          required
          rows="10"
        />
      </div>

      <div className="form-group">
        <label>Tip</label>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="blog">Blog</option>
          <option value="photo">Fotoğraf</option>
          <option value="video">Video</option>
          <option value="mixed">Karışık</option>
        </select>
      </div>

      <div className="form-group">
        <label>Resimler (URL)</label>
        <div className="url-input">
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Resim URL'si"
          />
          <button type="button" onClick={handleAddImage}>Ekle</button>
        </div>
        <div className="url-list">
          {formData.images.map((url, index) => (
            <div key={index} className="url-item">
              <span>{url}</span>
              <button type="button" onClick={() => handleRemoveImage(index)}>×</button>
            </div>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Videolar (URL)</label>
        <div className="url-input">
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Video URL'si"
          />
          <button type="button" onClick={handleAddVideo}>Ekle</button>
        </div>
        <div className="url-list">
          {formData.videos.map((url, index) => (
            <div key={index} className="url-item">
              <span>{url}</span>
              <button type="button" onClick={() => handleRemoveVideo(index)}>×</button>
            </div>
          ))}
        </div>
      </div>

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Oluşturuluyor...' : 'Proje Oluştur'}
      </button>
    </form>
  );
};

export default ProjectForm;
