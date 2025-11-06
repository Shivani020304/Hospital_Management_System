import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../../services/authService';
import '../../styles/Auth.css';

function Register() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    // Common fields
    email: '',
    password: '',
    confirmPassword: '',
    role: 'PATIENT',
    firstName: '',
    lastName: '',
    phone: '',
    
    // Patient fields
    dateOfBirth: '',
    gender: '',
    address: '',
    bloodGroup: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    
    // Doctor fields
    specialization: '',
    qualification: '',
    licenseNumber: '',
    experienceYears: '',
    bio: '',
    consultationFee: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Role-specific validation
    if (formData.role === 'PATIENT') {
      if (!formData.dateOfBirth) {
        setError('Date of birth is required for patients');
        return;
      }
      if (!formData.gender) {
        setError('Gender is required for patients');
        return;
      }
    }

    if (formData.role === 'DOCTOR') {
      if (!formData.specialization) {
        setError('Specialization is required for doctors');
        return;
      }
      if (!formData.qualification) {
        setError('Qualification is required for doctors');
        return;
      }
      if (!formData.licenseNumber) {
        setError('License number is required for doctors');
        return;
      }
    }

    setLoading(true);

    try {
      // Prepare data based on role
      const registrationData = {
        email: formData.email,
        password: formData.password,
        role: formData.role,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone
      };

      // Add patient-specific fields
      if (formData.role === 'PATIENT') {
        registrationData.dateOfBirth = formData.dateOfBirth;
        registrationData.gender = formData.gender;
        registrationData.address = formData.address;
        registrationData.bloodGroup = formData.bloodGroup;
        registrationData.emergencyContactName = formData.emergencyContactName;
        registrationData.emergencyContactPhone = formData.emergencyContactPhone;
      }

      // Add doctor-specific fields
      if (formData.role === 'DOCTOR') {
        registrationData.specialization = formData.specialization;
        registrationData.qualification = formData.qualification;
        registrationData.licenseNumber = formData.licenseNumber;
        registrationData.experienceYears = formData.experienceYears ? parseInt(formData.experienceYears) : 0;
        registrationData.bio = formData.bio;
        registrationData.consultationFee = formData.consultationFee ? parseFloat(formData.consultationFee) : 0;
      }

      await authService.register(registrationData);

      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.toString());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card registration-card">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join MedVault for secure health records</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          
          {/* Role Selection */}
          <div className="form-group">
            <label>I am a: *</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="form-input"
              required
            >
              <option value="PATIENT">Patient</option>
              <option value="DOCTOR">Doctor</option>
            </select>
          </div>

          {/* Common Fields */}
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter first name"
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter last name"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter phone number"
              required
            />
          </div>

          {/* Patient-Specific Fields */}
          {formData.role === 'PATIENT' && (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label>Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="form-input"
                    required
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
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  className="form-input"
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
                  value={formData.address}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  placeholder="Enter your address"
                  rows="3"
                />
              </div>

              <div className="section-title">Emergency Contact Information</div>

              <div className="form-group">
                <label>Emergency Contact Name</label>
                <input
                  type="text"
                  name="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter emergency contact name"
                />
              </div>

              <div className="form-group">
                <label>Emergency Contact Phone</label>
                <input
                  type="tel"
                  name="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter emergency contact phone"
                />
              </div>
            </>
          )}

          {/* Doctor-Specific Fields */}
          {formData.role === 'DOCTOR' && (
            <>
              <div className="form-group">
                <label>Specialization *</label>
                <input
                  type="text"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., Cardiologist, Pediatrician"
                  required
                />
              </div>

              <div className="form-group">
                <label>Qualification *</label>
                <input
                  type="text"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., MBBS, MD, DNB"
                  required
                />
              </div>

              <div className="form-group">
                <label>Medical License Number *</label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter license number"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Years of Experience</label>
                  <input
                    type="number"
                    name="experienceYears"
                    value={formData.experienceYears}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Years"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label>Consultation Fee (₹)</label>
                  <input
                    type="number"
                    name="consultationFee"
                    value={formData.consultationFee}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Fee amount"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Bio / About</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  placeholder="Tell us about yourself and your practice"
                  rows="4"
                />
              </div>
            </>
          )}

          {/* Password Fields */}
          <div className="section-title">Account Security</div>

          <div className="form-group">
            <label>Password *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              placeholder="Create password (min 6 characters)"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="form-input"
              placeholder="Re-enter password"
              required
            />
          </div>

          <button 
            type="submit" 
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;