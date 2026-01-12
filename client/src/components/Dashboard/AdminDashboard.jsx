import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="dashboard admin-dashboard">
      <h1>Yönetici Paneli</h1>
      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Kullanıcı Yönetimi</h2>
          <p>Tüm kullanıcılar burada gösterilecek</p>
        </div>
        <div className="dashboard-section">
          <h2>Eşleşme Yönetimi</h2>
          <p>Eşleşmeler burada yönetilecek</p>
        </div>
        <div className="dashboard-section">
          <h2>Aktivite Yönetimi</h2>
          <p>Tüm aktiviteler burada yönetilecek</p>
        </div>
        <div className="dashboard-section">
          <h2>İstatistikler</h2>
          <p>Sistem istatistikleri burada gösterilecek</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
