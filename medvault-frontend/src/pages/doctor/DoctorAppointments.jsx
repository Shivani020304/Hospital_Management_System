import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import appointmentService from '../../services/appointmentService';
import '../../styles/Appointments.css';

function DoctorAppointments() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);

    loadAppointments();
  }, [navigate]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const data = await appointmentService.getDoctorAppointments();
      setAppointments(data);
      setFilteredAppointments(data);
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (filter === 'ALL') {
      setFilteredAppointments(appointments);
    } else {
      setFilteredAppointments(
        appointments.filter(apt => apt.status === filter)
      );
    }
  }, [filter, appointments]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: '#ff9800',
      CONFIRMED: '#4caf50',
      COMPLETED: '#2196f3',
      CANCELLED: '#f44336'
    };
    return colors[status] || '#666';
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header doctor-header">
        <div className="header-content">
          <h1>MedVault - Doctor Portal</h1>
          <div className="header-right">
            <span className="user-name">Dr. {user.firstName} {user.lastName}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <aside className="dashboard-sidebar">
          <nav>
            <ul>
              <li onClick={() => navigate('/doctor/dashboard')}>
                <span>📊 Dashboard</span>
              </li>
              <li className="active">
                <span>📅 All Appointments</span>
              </li>
              <li>
                <span>👥 Patients</span>
              </li>
              <li>
                <span>📝 Prescriptions</span>
              </li>
              <li>
                <span>⏰ Schedule</span>
              </li>
              <li>
                <span>👤 Profile</span>
              </li>
            </ul>
          </nav>
        </aside>

        <main className="dashboard-main">
          <div className="page-title">
            <h2>All Appointments</h2>
            <p>Manage your consultations and patient appointments</p>
          </div>

          {/* Filter Buttons */}
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilter('ALL')}
            >
              All ({appointments.length})
            </button>
            <button
              className={`filter-btn ${filter === 'PENDING' ? 'active' : ''}`}
              onClick={() => setFilter('PENDING')}
            >
              Pending ({appointments.filter(a => a.status === 'PENDING').length})
            </button>
            <button
              className={`filter-btn ${filter === 'CONFIRMED' ? 'active' : ''}`}
              onClick={() => setFilter('CONFIRMED')}
            >
              Confirmed ({appointments.filter(a => a.status === 'CONFIRMED').length})
            </button>
            <button
              className={`filter-btn ${filter === 'COMPLETED' ? 'active' : ''}`}
              onClick={() => setFilter('COMPLETED')}
            >
              Completed ({appointments.filter(a => a.status === 'COMPLETED').length})
            </button>
            <button
              className={`filter-btn ${filter === 'CANCELLED' ? 'active' : ''}`}
              onClick={() => setFilter('CANCELLED')}
            >
              Cancelled ({appointments.filter(a => a.status === 'CANCELLED').length})
            </button>
          </div>

          {loading && (
            <div className="loading-message">Loading appointments...</div>
          )}

          {!loading && filteredAppointments.length > 0 && (
            <div className="appointments-grid">
              {filteredAppointments.map(appointment => (
                <div key={appointment.appointmentId} className="appointment-detail-card doctor-card">
                  <div className="card-header">
                    <div className="doctor-info-section">
                      <div className="doctor-avatar">👤</div>
                      <div>
                        <h3>{appointment.patientName}</h3>
                        <p className="specialization-text">Patient ID: #{appointment.patientId}</p>
                      </div>
                    </div>
                    <span 
                      className="status-badge-large"
                      style={{ backgroundColor: getStatusColor(appointment.status) }}
                    >
                      {appointment.status}
                    </span>
                  </div>

                  <div className="card-body">
                    <div className="detail-row">
                      <span className="detail-label">📅 Date:</span>
                      <span className="detail-value">{appointment.appointmentDate}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">🕐 Time:</span>
                      <span className="detail-value">{appointment.appointmentTime}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">📝 Reason:</span>
                      <span className="detail-value">{appointment.reason}</span>
                    </div>
                    {appointment.notes && (
                      <div className="detail-row">
                        <span className="detail-label">💬 Notes:</span>
                        <span className="detail-value">{appointment.notes}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">🗓️ Booked on:</span>
                      <span className="detail-value">{appointment.createdAt}</span>
                    </div>
                  </div>

                  <div className="card-footer">
                    <button className="action-button view-btn">
                      📋 View Patient History
                    </button>
                    {appointment.status === 'CONFIRMED' && (
                      <button className="action-button complete-btn">
                        ✓ Mark as Completed
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && filteredAppointments.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📅</div>
              <h3>No Appointments Found</h3>
              <p>
                {filter === 'ALL' 
                  ? "You don't have any appointments yet"
                  : `No ${filter.toLowerCase()} appointments`
                }
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default DoctorAppointments;