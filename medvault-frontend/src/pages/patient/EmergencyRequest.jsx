import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import emergencyService from '../../services/EmergencyService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/EmergencyRequest.css';

function EmergencyRequest() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [emergencyRequests, setEmergencyRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [requestData, setRequestData] = useState({
    urgencyLevel: 'HIGH',
    symptoms: '',
    location: '',
    contactNumber: '',
    additionalInfo: ''
  });

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    setRequestData(prev => ({
      ...prev,
      contactNumber: userData.phone || ''
    }));
    loadRequests();
  }, [navigate]);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await emergencyService.getPatientEmergencyRequests();
      setEmergencyRequests(data);
    } catch (error) {
      console.error('Error loading requests:', error);
      setError('Failed to load emergency requests');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRequestData({
      ...requestData,
      [name]: value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!requestData.symptoms.trim()) {
      setError('Please describe your emergency');
      return;
    }

    if (!requestData.location.trim()) {
      setError('Please provide your location');
      return;
    }

    if (!requestData.contactNumber.trim()) {
      setError('Please provide contact number');
      return;
    }

    try {
      setSubmitting(true);
      
      await emergencyService.createEmergencyRequest(requestData);

      setSuccess('🚨 Emergency request sent successfully! Medical team will respond shortly.');
      
      setRequestData({
        urgencyLevel: 'HIGH',
        symptoms: '',
        location: '',
        contactNumber: user.phone || '',
        additionalInfo: ''
      });
      
      loadRequests();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    } catch (error) {
      setError('Failed to submit request: ' + error.toString());
    } finally {
      setSubmitting(false);
    }
  };

  const getUrgencyColor = (level) => {
    const colors = {
      CRITICAL: '#c0392b',
      HIGH: '#e74c3c',
      MEDIUM: '#f39c12',
      LOW: '#27ae60'
    };
    return colors[level] || '#999';
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: '#f39c12',
      RESPONDED: '#3498db',
      RESOLVED: '#27ae60'
    };
    return colors[status] || '#999';
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) return <LoadingSpinner />;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header emergency-header">
        <div className="header-content">
          <h1>🏥 MedVault - Emergency</h1>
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
          <div className="emergency-alert">
            <h2>🚨 Emergency Medical Assistance</h2>
            <p>For life-threatening emergencies, call <strong>108</strong> or go to nearest hospital immediately</p>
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

          <div className="emergency-layout">
            <div className="request-form-section">
              <div className="form-card emergency-form">
                <h3>Request Emergency Assistance</h3>
                <p className="form-description">
                  Fill this form if you need urgent medical consultation
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Urgency Level *</label>
                    <select
                      name="urgencyLevel"
                      value={requestData.urgencyLevel}
                      onChange={handleChange}
                      className="form-input"
                      style={{ borderLeftColor: getUrgencyColor(requestData.urgencyLevel), borderLeftWidth: '5px' }}
                      required
                    >
                      <option value="CRITICAL">🔴 Critical - Life Threatening</option>
                      <option value="HIGH">🟠 High - Urgent</option>
                      <option value="MEDIUM">🟡 Medium - Important</option>
                      <option value="LOW">🟢 Low - Non-Urgent</option>
                    </select>
                    <p className="helper-text">
                      Select the urgency level to help doctors prioritize
                    </p>
                  </div>

                  <div className="form-group">
                    <label>Symptoms / Emergency Description *</label>
                    <textarea
                      name="symptoms"
                      value={requestData.symptoms}
                      onChange={handleChange}
                      className="form-input form-textarea"
                      placeholder="Describe your symptoms or emergency situation in detail..."
                      rows="5"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Current Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={requestData.location}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your current address"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Contact Number *</label>
                    <input
                      type="tel"
                      name="contactNumber"
                      value={requestData.contactNumber}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Emergency contact number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Additional Information</label>
                    <textarea
                      name="additionalInfo"
                      value={requestData.additionalInfo}
                      onChange={handleChange}
                      className="form-input form-textarea"
                      placeholder="Any allergies, current medications, medical history..."
                      rows="3"
                    />
                  </div>

                  <button
                    type="submit"
                    className="submit-btn emergency-submit-btn"
                    disabled={submitting}
                  >
                    {submitting ? '⏳ Sending Request...' : '🚨 Send Emergency Request'}
                  </button>
                </form>
              </div>
            </div>

            <div className="requests-sidebar">
              <div className="sidebar-card emergency-contacts-card">
                <h3>🚨 Emergency Contacts</h3>
                <div className="emergency-contacts">
                  <div className="contact-item">
                    <span className="contact-icon">🚑</span>
                    <div>
                      <h4>Ambulance</h4>
                      <p className="contact-number">108</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">🚓</span>
                    <div>
                      <h4>Police</h4>
                      <p className="contact-number">100</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">🚒</span>
                    <div>
                      <h4>Fire</h4>
                      <p className="contact-number">101</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="sidebar-card">
                <h3>📋 Your Emergency Requests</h3>
                
                {loading && <LoadingSpinner />}

                {!loading && emergencyRequests.length === 0 && (
                  <p className="no-requests">No emergency requests yet</p>
                )}

                {!loading && emergencyRequests.length > 0 && (
                  <div className="requests-scroll">
                    {emergencyRequests.map(request => (
                      <div key={request.emergencyId} className="mini-request-card">
                        <div className="request-header">
                          <span 
                            className="urgency-badge"
                            style={{ backgroundColor: getUrgencyColor(request.urgencyLevel) }}
                          >
                            {request.urgencyLevel}
                          </span>
                          <span 
                            className="status-badge"
                            style={{ backgroundColor: getStatusColor(request.status) }}
                          >
                            {request.status}
                          </span>
                        </div>
                        <p className="request-symptoms">{request.symptoms}</p>
                        <p className="request-time">📅 {request.createdAt}</p>
                        {request.respondedByName && (
                          <div className="responder-info">
                            <p className="request-responder">
                              👨‍⚕️ {request.respondedByName}
                            </p>
                            {request.responseMessage && (
                              <p className="response-message">
                                💬 {request.responseMessage}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default EmergencyRequest;