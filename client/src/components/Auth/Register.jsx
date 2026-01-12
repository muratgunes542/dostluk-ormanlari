import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    userType: 'student',
    // Student fields
    age: '',
    country: '',
    interests: [],
    learningLanguage: '',
    languageLevel: 'beginner',
    nativeLanguage: '',
    grade: '',
    school: '',
    bio: '',
    // School fields
    address: '',
    phone: '',
    website: '',
    description: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [interestInput, setInterestInput] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddInterest = () => {
    if (interestInput.trim() && !formData.interests.includes(interestInput.trim())) {
      setFormData({
        ...formData,
        interests: [...formData.interests, interestInput.trim()]
      });
      setInterestInput('');
    }
  };

  const handleRemoveInterest = (interest) => {
    setFormData({
      ...formData,
      interests: formData.interests.filter(i => i !== interest)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Kayıt başarısız');
      }

      // Save token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Redirect based on user type
      if (data.user.userType === 'admin') {
        navigate('/dashboard/admin');
      } else if (data.user.userType === 'school') {
        navigate('/dashboard/school');
      } else {
        navigate('/dashboard/student');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2>Kayıt Ol</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="userType">Kullanıcı Tipi</label>
          <select
            id="userType"
            name="userType"
            value={formData.userType}
            onChange={handleChange}
            required
          >
            <option value="student">Öğrenci</option>
            <option value="school">Okul</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="name">{formData.userType === 'student' ? 'Ad Soyad' : 'Okul Adı'}</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">E-posta</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
          />
        </div>

        {formData.userType === 'student' && (
          <>
            <div className="form-group">
              <label htmlFor="age">Yaş</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="10"
                max="25"
              />
            </div>

            <div className="form-group">
              <label htmlFor="country">Ülke</label>
              <input
                type="text"
                id="country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="nativeLanguage">Ana Diliniz</label>
              <input
                type="text"
                id="nativeLanguage"
                name="nativeLanguage"
                value={formData.nativeLanguage}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="learningLanguage">Öğrenmek İstediğiniz Dil</label>
              <input
                type="text"
                id="learningLanguage"
                name="learningLanguage"
                value={formData.learningLanguage}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="languageLevel">Dil Seviyesi</label>
              <select
                id="languageLevel"
                name="languageLevel"
                value={formData.languageLevel}
                onChange={handleChange}
                required
              >
                <option value="beginner">Başlangıç</option>
                <option value="intermediate">Orta</option>
                <option value="advanced">İleri</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="grade">Sınıf</label>
              <input
                type="text"
                id="grade"
                name="grade"
                value={formData.grade}
                onChange={handleChange}
                required
                placeholder="Örn: 9. Sınıf"
              />
            </div>

            <div className="form-group">
              <label htmlFor="interests">İlgi Alanları</label>
              <div className="interest-input">
                <input
                  type="text"
                  value={interestInput}
                  onChange={(e) => setInterestInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddInterest())}
                  placeholder="İlgi alanı ekle"
                />
                <button type="button" onClick={handleAddInterest}>Ekle</button>
              </div>
              <div className="interests-list">
                {formData.interests.map((interest, index) => (
                  <span key={index} className="interest-tag">
                    {interest}
                    <button type="button" onClick={() => handleRemoveInterest(interest)}>×</button>
                  </span>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="bio">Biyografi</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                placeholder="Kendiniz hakkında kısa bir açıklama"
              />
            </div>
          </>
        )}

        {formData.userType === 'school' && (
          <>
            <div className="form-group">
              <label htmlFor="address">Adres</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Telefon</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="website">Web Sitesi</label>
              <input
                type="url"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Açıklama</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Okul hakkında açıklama"
              />
            </div>
          </>
        )}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Kaydediliyor...' : 'Kayıt Ol'}
        </button>
      </form>
    </div>
  );
};

export default Register;
