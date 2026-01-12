import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Dostluk Ormanları
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Ana Sayfa</Link>
          </li>
          <li className="navbar-item">
            <Link to="/activities" className="navbar-link">Aktiviteler</Link>
          </li>
          <li className="navbar-item">
            <Link to="/my-friend" className="navbar-link">Arkadaşım</Link>
          </li>
          <li className="navbar-item">
            <Link to="/projects" className="navbar-link">Projeler</Link>
          </li>
          <li className="navbar-item">
            <Link to="/tree-planting" className="navbar-link">Fidan Dikim Etkinlikleri</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
