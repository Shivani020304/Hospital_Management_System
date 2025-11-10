import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { DOCTOR_MENU } from '../../utils/constants';
import '../../styles/Profile.css';

function DoctorProfile() {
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
    specialization: '',
    qualification: '',
    licenseNumber: '',
    experienceYears: '',
    consultationFee: '',
    bio: '',
    isAvailable: true
  });

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    if (userData.role !== 'DOCTOR') {
      navigate('/login');
      return;
    }

    setUser(userData);
    
    // Load profile data
    setProfileData({
      firstName: userData.firstName || '',
      lastName: userData.lastName || '',
      email: userData.email || '',
      phone: userData.phone || '',
      specialization: '',
      qualification: '',
      licenseNumber: '',
      experienceYears: '',
      consultationFee: '',
      bio: '',
      isAvailable: true
    });
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfileData({
      ...profileData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    
    try {
      setLoading(true);
      
      // TODO: Add API call to update profile
      // await profileService.updateDoctorProfile(profileData);
      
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
      <header className="dashboard-header doctor-header">
        <div className="header-content">
          <h1>🏥 MedVault - Doctor Portal</h1>
          <div className="header-right">
            <span className="user-name">👤 Dr. {user.firstName} {user.lastName}</span>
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
            <h2>👤 My Profile</h2>
            <p>Manage your professional information and preferences</p>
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
              <div className="profile-header doctor-profile-header">
                <div className="profile-avatar">
                  <span className="avatar-icon">👨‍⚕️</span>
                </div>
                <div className="profile-info">
                  <h3>Dr. {profileData.firstName} {profileData.lastName}</h3>
                  <p className="profile-email">{profileData.email}</p>
                  <span className="profile-badge doctor-badge">Doctor</span>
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
                </div>

                <div className="profile-section">
                  <h4>Professional Information</h4>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Specialization *</label>
                      <input
                        type="text"
                        name="specialization"
                        value={profileData.specialization}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="e.g., Cardiologist, Pediatrician"
                        disabled={!editing}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Qualification *</label>
                      <input
                        type="text"
                        name="qualification"
                        value={profileData.qualification}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="e.g., MBBS, MD"
                        disabled={!editing}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Medical License Number *</label>
                    <input
                      type="text"
                      name="licenseNumber"
                      value={profileData.licenseNumber}
                      onChange={handleChange}
                      className="form-input"
                      disabled={!editing}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Years of Experience</label>
                      <input
                        type="number"
                        name="experienceYears"
                        value={profileData.experienceYears}
                        onChange={handleChange}
                        className="form-input"
                        min="0"
                        disabled={!editing}
                      />
                    </div>
                    <div className="form-group">
                      <label>Consultation Fee (₹)</label>
                      <input
                        type="number"
                        name="consultationFee"
                        value={profileData.consultationFee}
                        onChange={handleChange}
                        className="form-input"
                        min="0"
                        step="0.01"
                        disabled={!editing}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Bio / About</label>
                    <textarea
                      name="bio"
                      value={profileData.bio}
                      onChange={handleChange}
                      className="form-input form-textarea"
                      placeholder="Tell us about yourself and your practice"
                      rows="4"
                      disabled={!editing}
                    />
                  </div>

                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="isAvailable"
                        checked={profileData.isAvailable}
                        onChange={handleChange}
                        disabled={!editing}
                      />
                      <span>Available for appointments</span>
                    </label>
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
                <span className="stat-label">Total Patients:</span>
                <span className="stat-value">0</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Availability:</span>
                <span className={`stat-value ${profileData.isAvailable ? 'active' : 'inactive'}`}>
                  {profileData.isAvailable ? 'Available' : 'Not Available'}
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DoctorProfile;