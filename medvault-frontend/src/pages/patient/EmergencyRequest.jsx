import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
//import '../../styles/Emergency.css';

function EmergencyRequest() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [emergencyRequests, setEmergencyRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [requestData, setRequestData] = useState({
    urgencyLevel: 'HIGH',
    symptoms: '',
    location: '',
    contactNumber: '',
    additionalInfo: ''
  });

  // Sample emergency requests
  const sampleRequests = [
    {
      id: 1,
      urgencyLevel: 'HIGH',
      symptoms: 'Severe chest pain, difficulty breathing',
      status: 'PENDING',
      timestamp: '2024-10-30 14:30:00',
      respondedBy: null
    },
    {
      id: 2,
      urgencyLevel: 'MEDIUM',
      symptoms: 'High fever, severe headache',
      status: 'RESPONDED',
      timestamp: '2024-10-29 10:15:00',
      respondedBy: 'Dr. Sarah Smith',
      response: 'Emergency team dispatched. Please go to nearest ER.'
    }
  ];

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    setRequestData({
      ...requestData,
      contactNumber: userData.phone || ''
    });
    loadRequests();
  }, [navigate]);

  const loadRequests = async () => {
    try {
      setLoading(true);
      // TODO: Load from API
      
      setTimeout(() => {
        setEmergencyRequests(sampleRequests);
        setLoading(false);
      }, 500);
      
    } catch (error) {
      console.error('Error loading requests:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!requestData.symptoms.trim()) {
      alert('Please describe your emergency');
      return;
    }

    if (!requestData.contactNumber.trim()) {
      alert('Please provide contact number');
      return;
    }

    try {
      setSubmitting(true);
      
      // TODO: Submit to backend
      // await emergencyService.createRequest(requestData);

      alert('🚨 Emergency request sent! Medical team will respond shortly.');
      
      setRequestData({
        urgencyLevel: 'HIGH',
        symptoms: '',
        location: '',
        contactNumber: user.phone || '',
        additionalInfo: ''
      });
      
      loadRequests();
      
    } catch (error) {
      alert('Failed to submit request: ' + error.toString());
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
                      value={requestData.urgencyLevel}
                      onChange={(e) => setRequestData({...requestData, urgencyLevel: e.target.value})}
                      className="form-input"
                      style={{ borderLeftColor: getUrgencyColor(requestData.urgencyLevel) }}
                      required
                    >
                      <option value="CRITICAL">🔴 Critical - Life Threatening</option>
                      <option value="HIGH">🟠 High - Urgent</option>
                      <option value="MEDIUM">🟡 Medium - Important</option>
                      <option value="LOW">🟢 Low - Non-Urgent</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Symptoms / Emergency Description *</label>
                    <textarea
                      value={requestData.symptoms}
                      onChange={(e) => setRequestData({...requestData, symptoms: e.target.value})}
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
                      value={requestData.location}
                      onChange={(e) => setRequestData({...requestData, location: e.target.value})}
                      className="form-input"
                      placeholder="Enter your current address"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Contact Number *</label>
                    <input
                      type="tel"
                      value={requestData.contactNumber}
                      onChange={(e) => setRequestData({...requestData, contactNumber: e.target.value})}
                      className="form-input"
                      placeholder="Emergency contact number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Additional Information</label>
                    <textarea
                      value={requestData.additionalInfo}
                      onChange={(e) => setRequestData({...requestData, additionalInfo: e.target.value})}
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
              <div className="sidebar-card">
                <h3>Emergency Contacts</h3>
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
                <h3>Your Emergency Requests</h3>
                
                {loading && <LoadingSpinner />}

                {!loading && emergencyRequests.length === 0 && (
                  <p className="no-requests">No requests yet</p>
                )}

                {!loading && emergencyRequests.length > 0 && (
                  <div className="requests-scroll">
                    {emergencyRequests.map(request => (
                      <div key={request.id} className="mini-request-card">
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
                        <p className="request-time">📅 {request.timestamp}</p>
                        {request.respondedBy && (
                          <p className="request-responder">
                            👨‍⚕️ Responded by: {request.respondedBy}
                          </p>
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