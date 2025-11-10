import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import permissionService from '../../services/permissionService';
import appointmentService from '../../services/appointmentService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/DocumentPermissions.css';

function DocumentPermissions() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [permissions, setPermissions] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showGrantForm, setShowGrantForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [grantData, setGrantData] = useState({
    doctorId: '',
    documentName: '',
    accessLevel: 'VIEW',
    expiryDate: ''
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
      const [permissionsData, doctorsData] = await Promise.all([
        permissionService.getPatientPermissions(),
        appointmentService.getAllDoctors()
      ]);
      
      setPermissions(permissionsData);
      setDoctors(doctorsData);
    } catch (error) {
      console.error('Error loading data:', error);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setGrantData({
      ...grantData,
      [name]: value
    });
    if (error) setError('');
  };

  const handleGrantAccess = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!grantData.doctorId) {
      setError('Please select a doctor');
      return;
    }

    if (!grantData.documentName.trim()) {
      setError('Please provide document name');
      return;
    }

    if (!grantData.expiryDate) {
      setError('Please select expiry date');
      return;
    }

    const expiryDate = new Date(grantData.expiryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (expiryDate <= today) {
      setError('Expiry date must be in the future');
      return;
    }

    try {
      await permissionService.grantPermission(grantData);
      
      setSuccess('✓ Access granted successfully!');
      setShowGrantForm(false);
      setGrantData({
        doctorId: '',
        documentName: '',
        accessLevel: 'VIEW',
        expiryDate: ''
      });
      loadData();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.toString());
    }
  };

  const handleRevokeAccess = async (permissionId) => {
    if (!window.confirm('Are you sure you want to revoke this access?')) {
      return;
    }

    try {
      await permissionService.revokePermission(permissionId);
      setSuccess('✓ Access revoked successfully!');
      loadData();
    } catch (err) {
      setError('Failed to revoke access: ' + err.toString());
    }
  };

  const getAccessLevelColor = (level) => {
    const colors = {
      FULL: '#e74c3c',
      EDIT: '#f39c12',
      VIEW: '#27ae60'
    };
    return colors[level] || '#999';
  };

  const getStatusColor = (status) => {
    const colors = {
      ACTIVE: '#27ae60',
      EXPIRED: '#95a5a6',
      REVOKED: '#e74c3c'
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
            <h2>🔐 Document Access Permissions</h2>
            <p>Control who can access your medical records</p>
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

          <div className="permissions-actions">
            <button 
              className="grant-access-btn"
              onClick={() => setShowGrantForm(!showGrantForm)}
            >
              {showGrantForm ? '✗ Cancel' : '➕ Grant Access to Doctor'}
            </button>
          </div>

          {showGrantForm && (
            <div className="grant-form-card">
              <h3>Grant Document Access</h3>
              <form onSubmit={handleGrantAccess}>
                <div className="form-group">
                  <label>Select Doctor *</label>
                  <select
                    name="doctorId"
                    value={grantData.doctorId}
                    onChange={handleChange}
                    className="form-input"
                    required
                  >
                    <option value="">Choose a doctor...</option>
                    {doctors.map(doctor => (
                      <option key={doctor.doctorId} value={doctor.doctorId}>
                        Dr. {doctor.firstName} {doctor.lastName} - {doctor.specialization}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Document Name *</label>
                  <input
                    type="text"
                    name="documentName"
                    value={grantData.documentName}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g., Blood Test Report, X-Ray Results"
                    required
                  />
                  <p className="helper-text">
                    Provide a clear name for the document you want to share
                  </p>
                </div>

                <div className="form-group">
                  <label>Access Level *</label>
                  <select
                    name="accessLevel"
                    value={grantData.accessLevel}
                    onChange={handleChange}
                    className="form-input"
                    required
                  >
                    <option value="VIEW">View Only - Doctor can view records</option>
                    <option value="EDIT">Edit - Doctor can add/edit records</option>
                    <option value="FULL">Full Access - Complete access to records</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Access Expiry Date *</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={grantData.expiryDate}
                    onChange={handleChange}
                    className="form-input"
                    min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                    required
                  />
                  <p className="helper-text">
                    Access will automatically expire on this date
                  </p>
                </div>

                <button type="submit" className="submit-btn">
                  ✓ Grant Access
                </button>
              </form>
            </div>
          )}

          <div className="permissions-section">
            <h3>Active & Past Permissions ({permissions.length})</h3>

            {loading && <LoadingSpinner message="Loading permissions..." />}

            {!loading && permissions.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">🔐</div>
                <h3>No Permissions Granted Yet</h3>
                <p>You haven't given any doctor access to your records</p>
              </div>
            )}

            {!loading && permissions.length > 0 && (
              <div className="permissions-grid">
                {permissions.map(permission => (
                  <div key={permission.permissionId} className="permission-card">
                    <div className="permission-header">
                      <div className="doctor-info">
                        <div className="doctor-avatar">👨‍⚕️</div>
                        <div>
                          <h4>{permission.doctorName}</h4>
                          <p className="specialization">{permission.doctorSpecialization}</p>
                        </div>
                      </div>
                      <div className="permission-badges">
                        <span 
                          className="access-badge"
                          style={{ backgroundColor: getAccessLevelColor(permission.accessLevel) }}
                        >
                          {permission.accessLevel}
                        </span>
                        <span 
                          className="status-badge"
                          style={{ backgroundColor: getStatusColor(permission.status) }}
                        >
                          {permission.status}
                        </span>
                      </div>
                    </div>

                    <div className="permission-details">
                      <div className="detail-row">
                        <span className="detail-icon">📄</span>
                        <span className="detail-label">Document:</span>
                        <span className="detail-value">{permission.documentName}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-icon">📅</span>
                        <span className="detail-label">Granted On:</span>
                        <span className="detail-value">{permission.grantedAt}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-icon">⏰</span>
                        <span className="detail-label">Expires On:</span>
                        <span className="detail-value">{permission.expiryDate}</span>
                      </div>
                      {permission.revokedAt && (
                        <div className="detail-row">
                          <span className="detail-icon">🚫</span>
                          <span className="detail-label">Revoked On:</span>
                          <span className="detail-value">{permission.revokedAt}</span>
                        </div>
                      )}
                    </div>

                    {permission.status === 'ACTIVE' && (
                      <div className="permission-actions">
                        <button 
                          className="action-btn revoke-btn"
                          onClick={() => handleRevokeAccess(permission.permissionId)}
                        >
                          🚫 Revoke Access
                        </button>
                      </div>
                    )}

                    {permission.status === 'EXPIRED' && (
                      <div className="expired-notice">
                        ⚠️ This permission has expired
                      </div>
                    )}

                    {permission.status === 'REVOKED' && (
                      <div className="revoked-notice">
                        🚫 This permission was revoked
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="info-section">
            <div className="info-card">
              <h4>📌 Important Information</h4>
              <ul>
                <li>You can revoke access at any time</li>
                <li>Doctors will be notified when access is granted or revoked</li>
                <li>All access activities are logged for your security</li>
                <li>You'll receive notifications when doctors access your records</li>
                <li>Expired permissions are automatically deactivated</li>
                <li>Provide clear document names to help doctors identify records</li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DocumentPermissions;