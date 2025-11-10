import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import appointmentService from '../../services/appointmentService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { DOCTOR_MENU } from '../../utils/constants';
import '../../styles/Dashboard.css';
import '../../styles/Appointments.css';

function BookingRequests() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [pendingAppointments, setPendingAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadPendingAppointments();
  }, [navigate]);

  const loadPendingAppointments = async () => {
    try {
      setLoading(true);
      const data = await appointmentService.getDoctorPendingAppointments();
      setPendingAppointments(data);
    } catch (error) {
      console.error('Error loading appointments:', error);
      setError('Failed to load booking requests');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (appointmentId) => {
    try {
      setActionLoading(appointmentId);
      await appointmentService.confirmAppointment(appointmentId);
      
      setSuccess('✓ Appointment confirmed successfully!');
      loadPendingAppointments();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to confirm appointment: ' + err.toString());
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to reject this appointment?')) {
      return;
    }

    try {
      setActionLoading(appointmentId);
      await appointmentService.rejectAppointment(appointmentId);
      
      setSuccess('Appointment rejected');
      loadPendingAppointments();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to reject appointment: ' + err.toString());
    } finally {
      setActionLoading(null);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) return <LoadingSpinner />;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header doctor-header">
        <div className="header-content">
          <h1>🏥 MedVault - Doctor Portal</h1>
          <div className="header-right">
            <span className="user-name">Dr. {user.firstName} {user.lastName}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <Sidebar menuItems={DOCTOR_MENU} />

        <main className="dashboard-main">
          <div className="page-title">
            <h2>📬 Booking Requests</h2>
            <p>Review and manage patient appointment requests</p>
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          {loading && <LoadingSpinner message="Loading booking requests..." />}

          {!loading && pendingAppointments.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📬</div>
              <h3>No Pending Requests</h3>
              <p>All appointment requests have been reviewed</p>
            </div>
          )}

          {!loading && pendingAppointments.length > 0 && (
            <div className="pending-appointments-grid">
              {pendingAppointments.map(appointment => (
                <div key={appointment.appointmentId} className="pending-appointment-card">
                  <div className="pending-card-header">
                    <div className="patient-info">
                      <div className="patient-avatar">👤</div>
                      <div>
                        <h4>{appointment.patientName}</h4>
                        <p className="patient-id">Patient ID: #{appointment.patientId}</p>
                      </div>
                    </div>
                  </div>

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

                  <div className="pending-card-actions">
                    <button
                      className="approve-btn"
                      onClick={() => handleConfirm(appointment.appointmentId)}
                      disabled={actionLoading === appointment.appointmentId}
                    >
                      {actionLoading === appointment.appointmentId ? '⏳ Processing...' : '✓ Approve'}
                    </button>
                    <button
                      className="reject-btn"
                      onClick={() => handleReject(appointment.appointmentId)}
                      disabled={actionLoading === appointment.appointmentId}
                    >
                      ✗ Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default BookingRequests;