import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import appointmentService from '../../services/appointmentService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/BookAppointment.css';

function BookAppointment() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [myAppointments, setMyAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    notes: ''
  });

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadPageData();
  }, [navigate]);

  const loadPageData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const doctorsData = await appointmentService.getAllDoctors();
      setDoctors(doctorsData);
      
      const appointmentsData = await appointmentService.getPatientAppointments();
      setMyAppointments(appointmentsData);
      
    } catch (error) {
      console.error('Error loading data:', error);
      setError('Failed to load data. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.doctorId) {
      setError('Please select a doctor');
      return;
    }
    if (!formData.appointmentDate) {
      setError('Please select appointment date');
      return;
    }
    if (!formData.appointmentTime) {
      setError('Please select appointment time');
      return;
    }
    if (!formData.reason.trim()) {
      setError('Please provide reason for appointment');
      return;
    }

    const selectedDate = new Date(formData.appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      setError('Cannot book appointment for past dates');
      return;
    }

    try {
      setSubmitting(true);

      const appointmentData = {
        ...formData,
        doctorId: parseInt(formData.doctorId)
      };

      await appointmentService.bookAppointment(appointmentData);

      setSuccess('✓ Appointment booked successfully! Doctor will review your request.');
      
      setFormData({
        doctorId: '',
        appointmentDate: '',
        appointmentTime: '',
        reason: '',
        notes: ''
      });

      loadPageData();
      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (err) {
      console.error('Booking error:', err);
      setError(err.toString() || 'Failed to book appointment');
    } finally {
      setSubmitting(false);
    }
  };

  const getSelectedDoctor = () => {
    return doctors.find(d => d.doctorId === parseInt(formData.doctorId));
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
          <div className="page-title">
            <h2>📅 Book New Appointment</h2>
            <p>Schedule a consultation with a doctor of your choice</p>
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

          <div className="booking-layout">
            <div className="booking-form-section">
              <div className="form-card">
                <h3>Appointment Details</h3>

                {loading && <LoadingSpinner message="Loading doctors..." />}

                {!loading && doctors.length === 0 && (
                  <div className="alert alert-error">
                    No doctors available. Please register doctors first.
                  </div>
                )}

                {!loading && doctors.length > 0 && (
                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Select Doctor *</label>
                      <select
                        name="doctorId"
                        value={formData.doctorId}
                        onChange={handleChange}
                        className="form-input"
                        required
                      >
                        <option value="">Choose a doctor...</option>
                        {doctors.map(doctor => (
                          <option key={doctor.doctorId} value={doctor.doctorId}>
                            Dr. {doctor.firstName} {doctor.lastName} - {doctor.specialization}
                            {doctor.consultationFee > 0 && ` (₹${doctor.consultationFee})`}
                          </option>
                        ))}
                      </select>
                    </div>

                    {formData.doctorId && getSelectedDoctor() && (
                      <div className="selected-doctor-info">
                        <div className="doctor-details-card">
                          <h4>Dr. {getSelectedDoctor().firstName} {getSelectedDoctor().lastName}</h4>
                          <p><strong>🎓 Specialization:</strong> {getSelectedDoctor().specialization}</p>
                          <p><strong>📜 Qualification:</strong> {getSelectedDoctor().qualification}</p>
                          <p><strong>⏱️ Experience:</strong> {getSelectedDoctor().experienceYears} years</p>
                          <p><strong>💰 Consultation Fee:</strong> ₹{getSelectedDoctor().consultationFee}</p>
                        </div>
                      </div>
                    )}

                    <div className="form-group">
                      <label>Appointment Date *</label>
                      <input
                        type="date"
                        name="appointmentDate"
                        value={formData.appointmentDate}
                        onChange={handleChange}
                        className="form-input"
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Appointment Time *</label>
                      <input
                        type="time"
                        name="appointmentTime"
                        value={formData.appointmentTime}
                        onChange={handleChange}
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Reason for Visit *</label>
                      <textarea
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        className="form-input form-textarea"
                        placeholder="Describe your symptoms or reason for consultation..."
                        rows="4"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Additional Notes (Optional)</label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        className="form-input form-textarea"
                        placeholder="Any additional information..."
                        rows="3"
                      />
                    </div>

                    <button
                      type="submit"
                      className="submit-btn"
                      disabled={submitting || loading}
                    >
                      {submitting ? '⏳ Booking...' : '✓ Book Appointment'}
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="appointments-sidebar">
              <div className="sidebar-card">
                <h3>
                  My Appointments
                  <span style={{ fontSize: '14px', color: '#718096' }}>
                    ({myAppointments.length})
                  </span>
                </h3>
                
                {loading && <LoadingSpinner />}

                {!loading && myAppointments.length === 0 && (
                  <div className="empty-appointments">
                    <p>No appointments yet</p>
                  </div>
                )}

                {!loading && myAppointments.length > 0 && (
                  <div className="appointments-scroll">
                    {myAppointments.map(appointment => (
                      <div key={appointment.appointmentId} className="mini-appointment-card">
                        <div className="mini-appointment-header">
                          <h4>{appointment.doctorName}</h4>
                          <span className={`mini-status status-${appointment.status.toLowerCase()}`}>
                            {appointment.status}
                          </span>
                        </div>
                        <p className="mini-date">
                          📅 {appointment.appointmentDate} • 🕐 {appointment.appointmentTime}
                        </p>
                        <p className="mini-reason">{appointment.reason}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="sidebar-card info-card">
                <h4>📌 Important Information</h4>
                <ul>
                  <li>Doctor will review and confirm your appointment</li>
                  <li>You'll receive notification once confirmed</li>
                  <li>Please arrive 10 minutes early</li>
                  <li>Bring any relevant medical documents</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default BookAppointment;