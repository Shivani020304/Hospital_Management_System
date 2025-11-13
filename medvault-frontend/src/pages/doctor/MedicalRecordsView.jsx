import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import permissionService from '../../services/permissionService';
import medicalRecordService from '../../services/medicalRecordService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { DOCTOR_MENU } from '../../utils/constants';
import '../../styles/Dashboard.css';
import '../../styles/MedicalRecords.css';

function MedicalRecordsView() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [viewingRecord, setViewingRecord] = useState(false);
  const [showRecordModal, setShowRecordModal] = useState(false);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadAccessibleRecords();
  }, [navigate]);

  const loadAccessibleRecords = async () => {
    try {
      setLoading(true);
      const data = await permissionService.getDoctorPermissions();
      setPermissions(data);
    } catch (error) {
      console.error('Error loading permissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredPermissions = () => {
    if (filter === 'ALL') return permissions;
    return permissions.filter(p => p.accessLevel === filter);
  };

  const getAccessLevelColor = (level) => {
    const colors = {
      FULL: '#e74c3c',
      EDIT: '#f39c12',
      VIEW: '#27ae60'
    };
    return colors[level] || '#999';
  };

  const handleViewRecord = async (permission) => {
    try {
      setViewingRecord(true);
      // Find the record directly by title and patient ID
      const record = await medicalRecordService.findRecordForDoctor(permission.documentName, permission.patientId);
      setSelectedRecord(record);
      setShowRecordModal(true);
    } catch (error) {
      console.error('Error viewing record:', error);
      alert('Failed to view record: ' + error.message);
    } finally {
      setViewingRecord(false);
    }
  };

  const handleDownloadRecord = async (permission) => {
    try {
      // Find the record directly by title and patient ID to get the record ID
      const record = await medicalRecordService.findRecordForDoctor(permission.documentName, permission.patientId);
      const blob = await medicalRecordService.downloadRecordForDoctor(record.recordId);

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = permission.documentName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading record:', error);
      alert('Failed to download record: ' + error.message);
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
            <h2>📁 Accessible Medical Records</h2>
            <p>View patient records you have been granted access to</p>
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilter('ALL')}
            >
              All Permissions ({permissions.length})
            </button>
            <button
              className={`filter-btn ${filter === 'VIEW' ? 'active' : ''}`}
              onClick={() => setFilter('VIEW')}
            >
              View Only ({permissions.filter(p => p.accessLevel === 'VIEW').length})
            </button>
            <button
              className={`filter-btn ${filter === 'EDIT' ? 'active' : ''}`}
              onClick={() => setFilter('EDIT')}
            >
              Edit Access ({permissions.filter(p => p.accessLevel === 'EDIT').length})
            </button>
            <button
              className={`filter-btn ${filter === 'FULL' ? 'active' : ''}`}
              onClick={() => setFilter('FULL')}
            >
              Full Access ({permissions.filter(p => p.accessLevel === 'FULL').length})
            </button>
          </div>

          {loading && <LoadingSpinner message="Loading accessible records..." />}

          {!loading && getFilteredPermissions().length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📁</div>
              <h3>No Accessible Records</h3>
              <p>
                {filter === 'ALL' 
                  ? 'You don\'t have access to any patient records yet' 
                  : `No records with ${filter} access`
                }
              </p>
            </div>
          )}

          {!loading && getFilteredPermissions().length > 0 && (
            <div className="records-grid">
              {getFilteredPermissions().map(permission => (
                <div key={permission.permissionId} className="record-card">
                  <div className="record-icon">📄</div>
                  
                  <div className="record-content">
                    <h4>{permission.documentName}</h4>
                    
                    <div className="patient-info-section">
                      <span className="patient-badge">
                        👤 {permission.patientName}
                      </span>
                    </div>

                    <div className="permission-info">
                      <div className="permission-item">
                        <span className="permission-label">Access Level:</span>
                        <span 
                          className="permission-badge"
                          style={{ backgroundColor: getAccessLevelColor(permission.accessLevel) }}
                        >
                          {permission.accessLevel}
                        </span>
                      </div>
                      
                      <div className="permission-item">
                        <span className="permission-label">Granted:</span>
                        <span className="permission-value">{permission.grantedAt}</span>
                      </div>
                      
                      <div className="permission-item">
                        <span className="permission-label">Expires:</span>
                        <span className="permission-value">{permission.expiryDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="record-actions">
                    <button
                      className="view-btn"
                      onClick={() => handleViewRecord(permission)}
                      disabled={viewingRecord}
                    >
                      👁️ View Document
                    </button>
                    {(permission.accessLevel === 'EDIT' || permission.accessLevel === 'FULL') && (
                      <button
                        className="download-btn"
                        onClick={() => handleDownloadRecord(permission)}
                      >
                        ⬇️ Download
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="info-section">
            <div className="info-card">
              <h4>📌 Access Information</h4>
              <ul>
                <li><strong>View Only:</strong> Can view records but cannot download or modify</li>
                <li><strong>Edit Access:</strong> Can view and download records</li>
                <li><strong>Full Access:</strong> Can view, download, and add notes to records</li>
                <li>All access is time-limited and can be revoked by patients</li>
                <li>Your access activities are logged for security</li>
              </ul>
            </div>
          </div>

          {/* Record Modal */}
          {showRecordModal && selectedRecord && (
            <div className="modal-overlay" onClick={() => setShowRecordModal(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>{selectedRecord.title}</h3>
                  <button
                    className="modal-close"
                    onClick={() => setShowRecordModal(false)}
                  >
                    ×
                  </button>
                </div>
                <div className="modal-body">
                  <div className="record-details">
                    <p><strong>Description:</strong> {selectedRecord.description}</p>
                    <p><strong>Type:</strong> {selectedRecord.recordType}</p>
                    <p><strong>Uploaded:</strong> {selectedRecord.uploadedAt}</p>
                  </div>
                  {selectedRecord.fileUrl && (
                    <div className="record-preview">
                      <iframe
                        src={selectedRecord.fileUrl}
                        title={selectedRecord.title}
                        width="100%"
                        height="400px"
                        style={{ border: '1px solid #ddd', borderRadius: '4px' }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default MedicalRecordsView;