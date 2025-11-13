import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import medicalRecordService from '../../services/medicalRecordService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/MedicalRecords.css';

function MedicalRecords() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const [uploadData, setUploadData] = useState({
    title: '',
    recordType: 'LAB_REPORT',
    description: '',
    file: null
  });

  // Sample records for demo
  const sampleRecords = [
    {
      id: 1,
      title: 'Blood Test Report',
      type: 'LAB_REPORT',
      date: '2024-10-25',
      doctor: 'Dr. Sarah Smith',
      description: 'Complete blood count report'
    },
    {
      id: 2,
      title: 'Prescription - Antibiotics',
      type: 'PRESCRIPTION',
      date: '2024-10-20',
      doctor: 'Dr. John Doe',
      description: 'Prescribed for throat infection'
    },
    {
      id: 3,
      title: 'X-Ray Chest',
      type: 'SCAN',
      date: '2024-10-15',
      doctor: 'Dr. Sarah Smith',
      description: 'Chest X-ray for respiratory check'
    }
  ];

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadRecords();
  }, [navigate]);

  const loadRecords = async () => {
    try {
      setLoading(true);
      const data = await medicalRecordService.getMyRecords();
      setRecords(data);
    } catch (error) {
      console.error('Error loading records:', error);
      // Fallback to sample data if API fails
      setRecords(sampleRecords);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    setUploadData({
      ...uploadData,
      file: e.target.files[0]
    });
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();

    if (!uploadData.file) {
      alert('Please select a file');
      return;
    }

    try {
      setUploading(true);

      await medicalRecordService.uploadRecord(uploadData);

      alert('✓ Record uploaded successfully!');
      setShowUploadForm(false);
      setUploadData({
        title: '',
        recordType: 'LAB_REPORT',
        description: '',
        file: null
      });
      loadRecords();

    } catch (error) {
      alert('Failed to upload: ' + error.toString());
    } finally {
      setUploading(false);
    }
  };

  const getFilteredRecords = () => {
    if (filter === 'ALL') return records;
    return records.filter(r => (r.recordType || r.type) === filter);
  };

  const getRecordIcon = (type) => {
    const icons = {
      LAB_REPORT: '🧪',
      PRESCRIPTION: '💊',
      SCAN: '🩻',
      DIAGNOSIS: '🏥',
      OTHER: '📄'
    };
    return icons[type] || '📄';
  };

  const handleDeleteRecord = async (recordId) => {
    if (!window.confirm('Are you sure you want to delete this medical record?')) {
      return;
    }

    try {
      await medicalRecordService.deleteRecord(recordId);
      alert('✓ Record deleted successfully!');
      loadRecords();
    } catch (error) {
      alert('Failed to delete record: ' + error.toString());
    }
  };

  const handleViewRecord = async (recordId) => {
    try {
      setLoading(true);
      const response = await medicalRecordService.downloadRecord(recordId);
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
      setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error('Error viewing record:', error);
      alert('Failed to view record');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadRecord = async (recordId) => {
    try {
      setLoading(true);
      const response = await medicalRecordService.downloadRecord(recordId);
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `medical_record_${recordId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error('Error downloading record:', error);
      alert('Failed to download record');
    } finally {
      setLoading(false);
    }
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
            <h2>📁 Medical Records</h2>
            <p>Manage and view your medical documents</p>
          </div>

          <div className="records-actions">
            <button 
              className="upload-btn"
              onClick={() => setShowUploadForm(!showUploadForm)}
            >
              {showUploadForm ? '✗ Cancel Upload' : '📤 Upload New Record'}
            </button>
          </div>

          {showUploadForm && (
            <div className="upload-form-card">
              <h3>Upload Medical Record</h3>
              <form onSubmit={handleUploadSubmit}>
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    value={uploadData.title}
                    onChange={(e) => setUploadData({...uploadData, title: e.target.value})}
                    className="form-input"
                    placeholder="e.g., Blood Test Report"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Record Type *</label>
                  <select
                    value={uploadData.recordType}
                    onChange={(e) => setUploadData({...uploadData, recordType: e.target.value})}
                    className="form-input"
                    required
                  >
                    <option value="LAB_REPORT">Lab Report</option>
                    <option value="PRESCRIPTION">Prescription</option>
                    <option value="SCAN">Scan/X-Ray</option>
                    <option value="DIAGNOSIS">Diagnosis</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={uploadData.description}
                    onChange={(e) => setUploadData({...uploadData, description: e.target.value})}
                    className="form-input form-textarea"
                    placeholder="Add any notes about this record..."
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label>File * (PDF, JPG, PNG - Max 10MB)</label>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="form-input file-input"
                    accept=".pdf,.jpg,.jpeg,.png"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={uploading}
                >
                  {uploading ? '⏳ Uploading...' : '✓ Upload Record'}
                </button>
              </form>
            </div>
          )}

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilter('ALL')}
            >
              All Records ({records.length})
            </button>
            <button
              className={`filter-btn ${filter === 'LAB_REPORT' ? 'active' : ''}`}
              onClick={() => setFilter('LAB_REPORT')}
            >
              Lab Reports ({records.filter(r => (r.recordType || r.type) === 'LAB_REPORT').length})
            </button>
            <button
              className={`filter-btn ${filter === 'PRESCRIPTION' ? 'active' : ''}`}
              onClick={() => setFilter('PRESCRIPTION')}
            >
              Prescriptions ({records.filter(r => (r.recordType || r.type) === 'PRESCRIPTION').length})
            </button>
            <button
              className={`filter-btn ${filter === 'SCAN' ? 'active' : ''}`}
              onClick={() => setFilter('SCAN')}
            >
              Scans ({records.filter(r => (r.recordType || r.type) === 'SCAN').length})
            </button>
          </div>

          {loading && <LoadingSpinner message="Loading records..." />}

          {!loading && getFilteredRecords().length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📁</div>
              <h3>No Medical Records Yet</h3>
              <p>Upload your first medical record to get started</p>
            </div>
          )}

          {!loading && getFilteredRecords().length > 0 && (
            <div className="records-grid">
              {getFilteredRecords().map(record => (
                <div key={record.recordId || record.id} className="record-card">
                  <div className="record-icon">
                    {getRecordIcon(record.recordType || record.type)}
                  </div>
                  <div className="record-content">
                    <h4>{record.title}</h4>
                    <p className="record-type">{(record.recordType || record.type).replace('_', ' ')}</p>
                    <p className="record-description">{record.description}</p>
                    <div className="record-meta">
<span>📅 {record.createdAt || record.date}</span>
<span>📏 {(record.fileSize / 1024 / 1024).toFixed(2)} MB</span>
</div>
</div>
<div className="record-actions">
<button className="view-btn" title="View" onClick={() => handleViewRecord(record.recordId || record.id)}>
👁️ View
</button>
<button className="download-btn" title="Download" onClick={() => handleDownloadRecord(record.recordId || record.id)}>
⬇️ Download
</button>
<button className="delete-btn" title="Delete" onClick={() => handleDeleteRecord(record.recordId || record.id)}>
🗑️ Delete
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
export default MedicalRecords;
