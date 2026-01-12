import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Activities from './pages/Activities';
import MyFriend from './pages/MyFriend';
import Projects from './pages/Projects';
import TreePlantingEvents from './pages/TreePlantingEvents';
import Messages from './pages/Messages';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import StudentDashboard from './components/Dashboard/StudentDashboard';
import SchoolDashboard from './components/Dashboard/SchoolDashboard';
import AdminDashboard from './components/Admin/AdminDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/my-friend" element={<MyFriend />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/tree-planting" element={<TreePlantingEvents />} />
            <Route path="/messages/*" element={<Messages />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard/student" element={<StudentDashboard />} />
            <Route path="/dashboard/school" element={<SchoolDashboard />} />
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
