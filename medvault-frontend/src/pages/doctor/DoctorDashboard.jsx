import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import appointmentService from '../../services/appointmentService';
import '../../styles/Dashboard.css';

function DoctorDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [pendingAppointments, setPendingAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null); // Track which appointment is being processed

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
      
      // Fetch statistics
      const statsData = await appointmentService.getDoctorStats();
      setStats(statsData);
      
      // Fetch pending appointments
      const pendingData = await appointmentService.getDoctorPendingAppointments();
      setPendingAppointments(pendingData);
      
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmAppointment = async (appointmentId) => {
    try {
      setActionLoading(appointmentId);
      await appointmentService.confirmAppointment(appointmentId);
      
      // Show success message
      alert('Appointment confirmed successfully!');
      
      // Reload data
      loadDashboardData();
    } catch (error) {
      alert('Failed to confirm appointment: ' + error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to reject this appointment?')) {
      return;
    }

    try {
      setActionLoading(appointmentId);
      await appointmentService.rejectAppointment(appointmentId);
      
      alert('Appointment rejected');
      
      // Reload data
      loadDashboardData();
    } catch (error) {
      alert('Failed to reject appointment: ' + error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      {/* Header */}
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

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <nav>
            <ul>
          

              <li className="active">
                <span>📊 Dashboard</span>
              </li>
              <li onClick={() => navigate('/doctor/appointments')}>
                <span>📅 All Appointments</span>
              </li>
              <li onClick={() => navigate('/doctor/patients')}>
                 <span>👥 Patients</span>
              </li>
              <li onClick={() => navigate('/doctor/prescriptions')}>
                 <span>📝 Prescriptions</span>
              </li>
              <li onClick={() => navigate('/doctor/schedule')}>
                <span>⏰ Schedule</span>
              </li>
              <li onClick={() => navigate('/doctor/profile')}>
                <span>👤 Profile</span>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Area */}
        <main className="dashboard-main">
          {/* Welcome Card */}
          <div className="welcome-card doctor-welcome">
            <h2>Welcome, Dr. {user.firstName}!</h2>
            <p>Manage your patients and appointments efficiently</p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="loading-message">Loading dashboard data...</div>
          )}

          {/* Stats Cards */}
          {!loading && stats && (
            <div className="stats-grid">
              <div className="stat-card doctor-stat">
                <div className="stat-icon">⏳</div>
                <div className="stat-content">
                  <h3>{stats.pendingAppointments || 0}</h3>
                  <p>Pending Requests</p>
                </div>
              </div>

              <div className="stat-card doctor-stat">
                <div className="stat-icon">📅</div>
                <div className="stat-content">
                  <h3>{stats.confirmedAppointments || 0}</h3>
                  <p>Upcoming Appointments</p>
                </div>
              </div>

              <div className="stat-card doctor-stat">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <h3>{stats.completedAppointments || 0}</h3>
                  <p>Completed</p>
                </div>
              </div>

              <div className="stat-card doctor-stat">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <h3>{stats.totalAppointments || 0}</h3>
                  <p>Total Consultations</p>
                </div>
              </div>
            </div>
          )}

          {/* Pending Appointments Section */}
          <div className="pending-section">
            <div className="section-header">
              <h3>⏳ Pending Appointment Requests</h3>
              <span className="badge">{pendingAppointments.length} requests</span>
            </div>

            {!loading && pendingAppointments.length === 0 && (
              <div className="empty-pending">
                <p>✅ No pending requests at the moment</p>
              </div>
            )}

            {!loading && pendingAppointments.length > 0 && (
              <div className="pending-appointments-grid">
                {pendingAppointments.map(appointment => (
                  <div key={appointment.appointmentId} className="pending-appointment-card">
                    {/* Patient Info */}
                    <div className="pending-card-header">
                      <div className="patient-info">
                        <div className="patient-avatar">👤</div>
                        <div>
                          <h4>{appointment.patientName}</h4>
                          <p className="patient-id">Patient ID: #{appointment.patientId}</p>
                        </div>
                      </div>
                    </div>

                    {/* Appointment Details */}
                    <div className="pending-card-body">
                      <div className="detail-row">
                        <span className="icon">📅</span>
                        <span className="label">Date:</span>
                        <span className="value">{appointment.appointmentDate}</span>
                      </div>
                      <div className="detail-row">
                        <span className="icon">🕐</span>
                        <span className="label">Time:</span>
                        <span className="value">{appointment.appointmentTime}</span>
                      </div>
                      <div className="detail-row full-width">
                        <span className="icon">📝</span>
                        <span className="label">Reason:</span>
                      </div>
                      <div className="reason-box">
                        {appointment.reason}
                      </div>
                      {appointment.notes && (
                        <>
                          <div className="detail-row full-width">
                            <span className="icon">💬</span>
                            <span className="label">Additional Notes:</span>
                          </div>
                          <div className="notes-box">
                            {appointment.notes}
                          </div>
                        </>
                      )}
                      <div className="detail-row">
                        <span className="icon">🗓️</span>
                        <span className="label">Requested on:</span>
                        <span className="value">{appointment.createdAt}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pending-card-actions">
                      <button
                        className="approve-btn"
                        onClick={() => handleConfirmAppointment(appointment.appointmentId)}
                        disabled={actionLoading === appointment.appointmentId}
                      >
                        {actionLoading === appointment.appointmentId ? 'Processing...' : '✓ Approve'}
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => handleRejectAppointment(appointment.appointmentId)}
                        disabled={actionLoading === appointment.appointmentId}
                      >
                        ✗ Reject
                      </button>
                    </div>

                    {/* View Patient History Button */}
                    <button className="view-history-btn">
                      📋 View Patient History
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <button 
                className="action-btn doctor-action"
                onClick={() => navigate('/doctor/appointments')}
              >
                <span className="action-icon">📅</span>
                <span>View All Appointments</span>
              </button>
              <button className="action-btn doctor-action">
                <span className="action-icon">👥</span>
                <span>Patient List</span>
              </button>
              <button className="action-btn doctor-action">
                <span className="action-icon">📝</span>
                <span>Write Prescription</span>
              </button>
              <button className="action-btn doctor-action">
                <span className="action-icon">⚙️</span>
                <span>Update Availability</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DoctorDashboard;


