import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/Profile.css';

function PatientProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: ''
  });

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    
    // Load profile data
    setProfileData({
      firstName: userData.firstName || '',
      lastName: userData.lastName || '',
      email: userData.email || '',
      phone: userData.phone || '',
      dateOfBirth: '',
      gender: '',
      bloodGroup: '',
      address: '',
      emergencyContactName: '',
      emergencyContactPhone: ''
    });
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    
    try {
      setLoading(true);
      
      // TODO: Add API call to update profile
      // await profileService.updateProfile(profileData);
      
      setSuccess('✓ Profile updated successfully!');
      setEditing(false);
      
      setTimeout(() => setSuccess(''), 3000);
      
    } catch (err) {
      setError('Failed to update profile: ' + err.toString());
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
            <h2>👤 My Profile</h2>
            <p>Manage your personal information and preferences</p>
          </div>

          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <div className="profile-container">
            <div className="profile-card">
              <div className="profile-header">
                <div className="profile-avatar">
                  <span className="avatar-icon">👤</span>
                </div>
                <div className="profile-info">
                  <h3>{profileData.firstName} {profileData.lastName}</h3>
                  <p className="profile-email">{profileData.email}</p>
                  <span className="profile-badge">Patient</span>
                </div>
                <button 
                  className="edit-btn"
                  onClick={() => setEditing(!editing)}
                >
                  {editing ? '✗ Cancel' : '✏️ Edit Profile'}
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="profile-section">
                  <h4>Personal Information</h4>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={profileData.firstName}
                        onChange={handleChange}
                        className="form-input"
                        disabled={!editing}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={profileData.lastName}
                        onChange={handleChange}
                        className="form-input"
                        disabled={!editing}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={profileData.email}
                        onChange={handleChange}
                        className="form-input"
                        disabled
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={profileData.phone}
                        onChange={handleChange}
                        className="form-input"
                        disabled={!editing}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Date of Birth</label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={profileData.dateOfBirth}
                        onChange={handleChange}
                        className="form-input"
                        disabled={!editing}
                      />
                    </div>
                    <div className="form-group">
                      <label>Gender</label>
                      <select
                        name="gender"
                        value={profileData.gender}
                        onChange={handleChange}
                        className="form-input"
                        disabled={!editing}
                      >
                        <option value="">Select Gender</option>
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Blood Group</label>
                    <select
                      name="bloodGroup"
                      value={profileData.bloodGroup}
                      onChange={handleChange}
                      className="form-input"
                      disabled={!editing}
                    >
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Address</label>
                    <textarea
                      name="address"
                      value={profileData.address}
                      onChange={handleChange}
                      className="form-input form-textarea"
                      disabled={!editing}
                      rows="3"
                    />
                  </div>
                </div>

                <div className="profile-section">
                  <h4>Emergency Contact</h4>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Emergency Contact Name</label>
                      <input
                        type="text"
                        name="emergencyContactName"
                        value={profileData.emergencyContactName}
                        onChange={handleChange}
                        className="form-input"
                        disabled={!editing}
                      />
                    </div>
                    <div className="form-group">
                      <label>Emergency Contact Phone</label>
                      <input
                        type="tel"
                        name="emergencyContactPhone"
                        value={profileData.emergencyContactPhone}
                        onChange={handleChange}
                        className="form-input"
                        disabled={!editing}
                      />
                    </div>
                  </div>
                </div>

                {editing && (
                  <div className="form-actions">
                    <button 
                      type="submit" 
                      className="submit-btn"
                      disabled={loading}
                    >
                      {loading ? '⏳ Saving...' : '✓ Save Changes'}
                    </button>
                  </div>
                )}
              </form>
            </div>

            <div className="profile-stats-card">
              <h4>Account Statistics</h4>
              <div className="stat-item">
                <span className="stat-label">Account Status:</span>
                <span className="stat-value active">Active</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Member Since:</span>
                <span className="stat-value">October 2024</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Total Appointments:</span>
                <span className="stat-value">0</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Medical Records:</span>
                <span className="stat-value">0</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default PatientProfile;