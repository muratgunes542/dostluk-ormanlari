import React from 'react';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Dostluk Ormanları'na Hoş Geldiniz</h1>
        <p>Öğrenciler ve okullar arasında dostluk köprüleri kuruyoruz</p>
      </section>
      <section className="features">
        <div className="feature-card">
          <h3>Eşleşme Sistemi</h3>
          <p>Öğrenciler ve okullar otomatik olarak eşleştirilir</p>
        </div>
        <div className="feature-card">
          <h3>Aktiviteler</h3>
          <p>Birlikte çeşitli aktiviteler yapın</p>
        </div>
        <div className="feature-card">
          <h3>Fidan Dikim</h3>
          <p>Çevreye katkıda bulunun, fidan dikin</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
