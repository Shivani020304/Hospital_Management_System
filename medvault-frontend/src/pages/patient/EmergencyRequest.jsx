import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import emergencyService from '../../services/emergencyService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/EmergencyRequest.css';

function EmergencyRequest() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [emergencyRequests, setEmergencyRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [requestData, setRequestData] = useState({
    urgencyLevel: 'HIGH',
    symptoms: '',
    location: '',
    contactNumber: ''
  });

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadData();
  }, [navigate]);

  const loadData = async () => {
    try {
      setLoading(true);
      const requests = await emergencyService.getPatientEmergencyRequests();
      setEmergencyRequests(requests);
    } catch (error) {
      console.error('Error loading emergency requests:', error);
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

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!requestData.symptoms.trim()) {
      setError('Please provide a description of the emergency');
      return;
    }

    if (!requestData.location.trim()) {
      setError('Please provide your current location');
      return;
    }

    if (!requestData.contactNumber.trim()) {
      setError('Please provide a contact number');
      return;
    }

    try {
      await emergencyService.createEmergencyRequest(requestData);

      setSuccess('✓ Emergency request submitted successfully! Help is on the way.');
      setShowRequestForm(false);
      setRequestData({
        urgencyLevel: 'HIGH',
        symptoms: '',
        location: '',
        contactNumber: ''
      });
      loadData();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError('Failed to submit emergency request: ' + err.toString());
    }
  };



  const handleCancelRequest = async (requestId) => {
    if (!window.confirm('Are you sure you want to cancel this emergency request?')) {
      return;
    }

    try {
      await emergencyService.cancelEmergencyRequest(requestId);
      setSuccess('✓ Emergency request cancelled successfully!');
      loadData();
    } catch (err) {
      setError('Failed to cancel request: ' + err.toString());
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) return <LoadingSpinner />;

  return (
    <div className="emergency-container">
      <header className="emergency-header">
        <div className="emergency-header-content">
          <div className="flex">
            <h1 className="emergency-title">🏥 MedVault</h1>
            <div className="emergency-user-info">
              <span className="emergency-user-name">👤 {user.firstName} {user.lastName}</span>
              <button
                onClick={handleLogout}
                className="emergency-logout-btn"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="emergency-main">
        <Sidebar menuItems={PATIENT_MENU} />

        <main className="emergency-content">
          <div className="emergency-page-title">
            <h2>🚨 Emergency Request</h2>
            <p>Request immediate medical assistance</p>
          </div>

          {error && (
            <div className="emergency-alert emergency-alert-error">
              {error}
            </div>
          )}

          {success && (
            <div className="emergency-alert emergency-alert-success">
              {success}
            </div>
          )}

          <div className="mb-6">
            <button
              className="emergency-request-btn"
              onClick={() => setShowRequestForm(!showRequestForm)}
            >
              {showRequestForm ? '✗ Cancel' : '🚨 Request Emergency Help'}
            </button>
          </div>

          {showRequestForm && (
            <div className="emergency-form-container">
              <h3 className="emergency-form-title">🚨 Emergency Request Form</h3>
              <form onSubmit={handleSubmitRequest} className="emergency-form">
                <div className="emergency-form-group">
                  <label className="emergency-form-label">Urgency Level *</label>
                  <select
                    name="urgencyLevel"
                    value={requestData.urgencyLevel}
                    onChange={handleChange}
                    className="emergency-form-select"
                    required
                  >
                    <option value="CRITICAL">Critical - Life threatening emergency</option>
                    <option value="HIGH">High - Urgent medical attention needed</option>
                    <option value="MEDIUM">Medium - Medical attention needed soon</option>
                    <option value="LOW">Low - Non-urgent medical concern</option>
                  </select>
                </div>

                <div className="emergency-form-group">
                  <label className="emergency-form-label">Description of Emergency *</label>
                  <textarea
                    name="symptoms"
                    value={requestData.symptoms}
                    onChange={handleChange}
                    className="emergency-form-textarea"
                    placeholder="Describe your medical emergency in detail..."
                    rows="4"
                    required
                  />
                  <p className="emergency-form-help">
                    Provide as much detail as possible about your condition and symptoms
                  </p>
                </div>

                <div className="emergency-form-group">
                  <label className="emergency-form-label">Current Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={requestData.location}
                    onChange={handleChange}
                    className="emergency-form-input"
                    placeholder="e.g., 123 Main St, City, State"
                    required
                  />
                  <p className="emergency-form-help">
                    Provide your exact location for emergency responders
                  </p>
                </div>

                <div className="emergency-form-group">
                  <label className="emergency-form-label">Contact Number *</label>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={requestData.contactNumber}
                    onChange={handleChange}
                    className="emergency-form-input"
                    placeholder="e.g., +1 (555) 123-4567"
                    required
                  />
                  <p className="emergency-form-help">
                    Number where emergency responders can reach you
                  </p>
                </div>

                <button
                  type="submit"
                  className="emergency-submit-btn"
                >
                  🚨 Submit Emergency Request
                </button>
              </form>
            </div>
          )}

          <div className="emergency-requests-container">
            <h3 className="emergency-requests-title">Your Emergency Requests ({emergencyRequests.length})</h3>

            {loading && <LoadingSpinner message="Loading emergency requests..." />}

            {!loading && emergencyRequests.length === 0 && (
              <div className="emergency-empty-state">
                <div className="emergency-empty-icon">🚨</div>
                <h3 className="emergency-empty-title">No Emergency Requests</h3>
                <p className="emergency-empty-text">You haven't made any emergency requests yet</p>
              </div>
            )}

            {!loading && emergencyRequests.length > 0 && (
              <div className="emergency-requests-list">
                {emergencyRequests.map(request => (
                  <div key={request.requestId} className="emergency-request-card">
                    <div className="emergency-request-header">
                      <div className="emergency-request-content">
                        <div className="emergency-request-badges">
                          <span className={`emergency-badge emergency-badge-${request.urgencyLevel.toLowerCase()}`}>
                            {request.urgencyLevel}
                          </span>
                          <span className={`emergency-badge emergency-badge-${request.status.toLowerCase().replace('_', '-')}`}>
                            {request.status}
                          </span>
                        </div>
                        <p className="emergency-request-description">{request.symptoms}</p>
                        <div className="emergency-request-details">
                          <div className="emergency-request-detail">
                            <span>📍</span>
                            <span>{request.location}</span>
                          </div>
                          <div className="emergency-request-detail">
                            <span>📞</span>
                            <span>{request.contactNumber}</span>
                          </div>
                          <div className="emergency-request-detail">
                            <span>📅</span>
                            <span>Requested: {request.createdAt}</span>
                          </div>
                          {request.respondedAt && (
                            <div className="emergency-request-detail">
                              <span>⏰</span>
                              <span>Responded: {request.respondedAt}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {request.respondedByName && (
                      <div className="emergency-doctor-info">
                        <div className="flex">
                          <span>👨‍⚕️</span>
                          <span className="font-medium">Assigned Doctor: {request.respondedByName}</span>
                        </div>
                      </div>
                    )}

                    {(request.status === 'PENDING' || request.status === 'ACCEPTED') && (
                      <div className="emergency-request-actions">
                        <button
                          className="emergency-cancel-btn"
                          onClick={() => handleCancelRequest(request.requestId)}
                        >
                          Cancel Request
                        </button>
                      </div>
                    )}

                    {request.status === 'COMPLETED' && (
                      <div className="emergency-status-completed">
                        <div className="flex">
                          <span>✅</span>
                          <span className="font-medium">Emergency request completed successfully</span>
                        </div>
                      </div>
                    )}

                    {request.status === 'CANCELLED' && (
                      <div className="emergency-status-cancelled">
                        <div className="flex">
                          <span>❌</span>
                          <span className="font-medium">Emergency request was cancelled</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="emergency-guidelines">
            <h4 className="emergency-guidelines-title">🚨 Emergency Guidelines</h4>
            <ul className="emergency-guidelines-list">
              <li>• Only use this feature for genuine medical emergencies</li>
              <li>• Provide accurate location and contact information</li>
              <li>• Stay calm and follow instructions from emergency responders</li>
              <li>• Emergency requests will be prioritized based on urgency level</li>
              <li>• You can cancel requests if the situation improves</li>
              <li>• All emergency activities are logged for your safety</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}

export default EmergencyRequest;
