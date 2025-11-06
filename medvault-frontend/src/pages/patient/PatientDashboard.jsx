import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import appointmentService from '../../services/appointmentService';
import Sidebar from '../../components/Sidebar';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/Dashboard.css';

function PatientDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadDashboardData();
  }, [navigate]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      const statsData = await appointmentService.getPatientStats();
      setStats(statsData);
      
      const appointmentsData = await appointmentService.getPatientAppointments();
      setAppointments(appointmentsData.slice(0, 5));
      
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) return <LoadingSpinner />;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🏥 MedVault</h1>
          <div className="header-right">
            <span className="user-name">👤 {user.firstName} {user.lastName}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <Sidebar menuItems={PATIENT_MENU} />

        <main className="dashboard-main">
          <div className="welcome-card">
            <h2>Welcome, {user.firstName}! 👋</h2>
            <p>Manage your health records and appointments in one place</p>
          </div>

          {loading && <LoadingSpinner message="Loading dashboard..." />}

          {!loading && stats && (
            <div className="stats-grid">
              <StatCard
                icon="📅"
                title="Upcoming Appointments"
                value={stats.confirmedAppointments || 0}
                color="#667eea"
              />
              <StatCard
                icon="⏳"
                title="Pending Requests"
                value={stats.pendingAppointments || 0}
                color="#f39c12"
              />
              <StatCard
                icon="✅"
                title="Completed"
                value={stats.completedAppointments || 0}
                color="#27ae60"
              />
              <StatCard
                icon="📊"
                title="Total Appointments"
                value={stats.totalAppointments || 0}
                color="#3498db"
              />
            </div>
          )}

          <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <button 
            className="action-btn"
            onClick={() => navigate('/patient/book-appointment')}
          >
            <span className="action-icon">📅</span>
            <span>Book Appointment</span>
          </button>
          <button 
            className="action-btn"
            onClick={() => navigate('/patient/medical-records')}
          >
            <span className="action-icon">📁</span>
            <span>Medical Records</span>
          </button>
          <button 
            className="action-btn"
            onClick={() => navigate('/patient/prescriptions')}
          >
            <span className="action-icon">💊</span>
            <span>Prescriptions</span>
          </button>
          <button 
            className="action-btn"
            onClick={() => navigate('/patient/emergency')}
          >
            <span className="action-icon">🚨</span>
            <span>Emergency Request</span>
          </button>
        </div>
      </div>
  

          {!loading && appointments.length > 0 && (
            <div className="recent-appointments">
              <div className="section-header">
                <h3>Recent Appointments</h3>
                <button 
                  className="view-all-link"
                  onClick={() => navigate('/patient/appointments')}
                >
                  View All →
                </button>
              </div>
              
              <div className="appointments-list">
                {appointments.map(appointment => (
                  <div key={appointment.appointmentId} className="appointment-card">
                    <div className="appointment-header">
                      <div className="doctor-info">
                        <h4>{appointment.doctorName}</h4>
                        <p className="specialization">{appointment.specialization}</p>
                      </div>
                      <span className={`status-badge status-${appointment.status.toLowerCase()}`}>
                        {appointment.status}
                      </span>
                    </div>
                    
                    <div className="appointment-details">
                      <div className="detail-item">
                        <span className="detail-icon">📅</span>
                        <span>{appointment.appointmentDate}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-icon">🕐</span>
                        <span>{appointment.appointmentTime}</span>
                      </div>
                    </div>
                    
                    <div className="appointment-reason">
                      <strong>Reason:</strong> {appointment.reason}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && appointments.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📅</div>
              <h3>No Appointments Yet</h3>
              <p>Book your first appointment to get started</p>
              <button 
                className="primary-btn"
                onClick={() => navigate('/patient/book-appointment')}
              >
                Book Appointment
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default PatientDashboard;