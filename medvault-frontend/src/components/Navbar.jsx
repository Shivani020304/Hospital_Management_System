import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/UseAuth';
import logo from '../assets/images/logo.png';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <img src={logo} alt="MedVault" style={styles.logo} />
        <Link to="/" style={styles.title}>MedVault</Link>
      </div>

      <div style={styles.links}>
        <Link to="/book-appointment" style={styles.link}>Book</Link>
        <Link to="/my-records" style={styles.link}>Records</Link>
        {currentUser?.role === 'DOCTOR' && <Link to="/doctor-schedule" style={styles.link}>Schedule</Link>}
        {currentUser?.role === 'ADMIN' && <Link to="/admin/dashboard" style={styles.link}>Admin</Link>}
        {!currentUser ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        ) : (
          <>
            <span style={styles.user}>{currentUser.firstName || currentUser.email}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    borderBottom: '1px solid #eee',
    background: '#ffffff',
  },
  brand: { display: 'flex', alignItems: 'center' },
  logo: { width: 36, height: 36, marginRight: 8 },
  title: { textDecoration: 'none', color: '#222', fontWeight: 700, fontSize: 18 },
  links: { display: 'flex', alignItems: 'center', gap: 12 },
  link: { textDecoration: 'none', color: '#333' },
  user: { marginLeft: 8, marginRight: 8 },
  btn: { padding: '6px 10px', background: '#f44', color: '#fff', border: 'none', borderRadius: 4 }
};
