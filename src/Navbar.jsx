import React, { useState } from "react";
import { FaUserCircle, FaBars, FaTimes, FaSignOutAlt, FaThLarge } from "react-icons/fa";
import { useNavigate, Link, useLocation } from "react-router-dom"; 
import { toast } from "react-hot-toast";
import "./Navbar.css";

function Navbar() {
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out successfully! 👋");
    navigate('/login');
  };

  const goToDashboard = () => {
    if (role === 'ROLE_ADMIN') navigate('/admin');
    else if (role === 'ROLE_TEACHER') navigate('/teacher');
    else navigate('/courses');
    setIsMobile(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => navigate('/')}>
        <img src="/icon/icon.png" alt="Logo" />
        <span className="logo-text">Inspire Classes</span>
      </div>

      <ul className={isMobile ? "nav-links-mobile" : "nav-links"}>
  {!token ? (
    <>
      <li>
        <Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={() => setIsMobile(false)}>
          Home
        </Link>
      </li>
      <li>
        <a href="about" onClick={() => setIsMobile(false)}>About Us</a>
      </li>
      <li>
        <a href="contact" onClick={() => setIsMobile(false)}>Contact</a>
      </li>
      
      {/* 📱 Ye sirf Mobile Menu ke andar dikhega jab user login nahi hoga */}
      <li className="mobile-only-auth">
        <button className="login-btn" onClick={() => { navigate('/login'); setIsMobile(false); }}>
          <FaUserCircle className="user-icon" /> Login / Register
        </button>
      </li>
    </>
  ) : (
    <li>
      <Link to="/courses" className={location.pathname === '/courses' ? 'active' : ''} onClick={() => setIsMobile(false)}>
        Courses
      </Link>
    </li>
  )}
</ul>

<div className="nav-auth">
  {token ? (
    <div className="user-logged-in">
      <button className="dashboard-nav-btn" onClick={goToDashboard}>
        <FaThLarge /> Dashboard
      </button>
      <button className="logout-nav-btn" onClick={handleLogout} title="Logout">
        <FaSignOutAlt />
      </button>
    </div>
  ) : (
    /* 💻 Ye desktop-auth class sirf bade screens par dikhegi */
    <button className="login-btn desktop-auth" onClick={() => navigate('/login')}>
      <FaUserCircle className="user-icon" /> Login / Register
    </button>
  )}
  
  <button className="mobile-menu-icon" onClick={() => setIsMobile(!isMobile)}>
    {isMobile ? <FaTimes /> : <FaBars />}
  </button>
</div>
    </nav>
  );
}

export default Navbar;