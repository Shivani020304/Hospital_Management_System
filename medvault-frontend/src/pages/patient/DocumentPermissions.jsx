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
    expiryDate: '',
    file: null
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
    const { name, value, files } = e.target;
    if (name === 'file') {
      setGrantData({
        ...grantData,
        file: files[0]
      });
    } else {
      setGrantData({
        ...grantData,
        [name]: value
      });
    }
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
      if (grantData.file) {
        await permissionService.uploadDocument(grantData);
      } else {
        await permissionService.grantPermission(grantData);
      }

      setSuccess('✓ Access granted successfully!');
      setShowGrantForm(false);
      setGrantData({
        doctorId: '',
        documentName: '',
        accessLevel: 'VIEW',
        expiryDate: '',
        file: null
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



  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">🏥 MedVault</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">👤 {user.firstName} {user.lastName}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <Sidebar menuItems={PATIENT_MENU} />

        <main className="flex-1 p-6">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">🔐 Document Access Permissions</h2>
            <p className="text-gray-600">Control who can access your medical records</p>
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
              <form onSubmit={handleGrantAccess} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Doctor *</label>
                  <select
                    name="doctorId"
                    value={grantData.doctorId}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Document Name *</label>
                  <input
                    type="text"
                    name="documentName"
                    value={grantData.documentName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Blood Test Report, X-Ray Results"
                    required
                  />
                  <p className="helper-text">
                    Provide a clear name for the document you want to share
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Access Level *</label>
                  <select
                    name="accessLevel"
                    value={grantData.accessLevel}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="VIEW">View Only - Doctor can view records</option>
                    <option value="EDIT">Edit - Doctor can add/edit records</option>
                    <option value="FULL">Full Access - Complete access to records</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Upload Document (Optional)</label>
                  <input
                    type="file"
                    name="file"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                  <p className="helper-text">
                    Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Access Expiry Date *</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={grantData.expiryDate}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                    required
                  />
                  <p className="helper-text">
                    Access will automatically expire on this date
                  </p>
                </div>

                <button
                  type="submit"
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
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
                        <span className={`access-badge ${permission.accessLevel.toLowerCase()}`}>
                          {permission.accessLevel}
                        </span>
                        <span className={`status-badge ${permission.status.toLowerCase()}`}>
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
