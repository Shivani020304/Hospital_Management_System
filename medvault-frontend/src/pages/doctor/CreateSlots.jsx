import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { DOCTOR_MENU } from '../../utils/constants';
import '../../styles/CreateSlots.css';

function CreateSlots() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [slotData, setSlotData] = useState({
    date: '',
    startTime: '',
    endTime: '',
    slotDuration: '30',
    maxPatients: '1'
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
    loadSlots();
  }, [navigate]);

  const loadSlots = async () => {
    try {
      setLoading(true);
      // TODO: Load from API
      // const data = await slotService.getDoctorSlots();
      // setSlots(data);
      
      // Sample data for now
      setSlots([
        {
          id: 1,
          date: '2024-11-15',
          startTime: '09:00',
          endTime: '12:00',
          slotDuration: 30,
          maxPatients: 1,
          bookedCount: 3,
          status: 'ACTIVE'
        },
        {
          id: 2,
          date: '2024-11-16',
          startTime: '14:00',
          endTime: '17:00',
          slotDuration: 30,
          maxPatients: 1,
          bookedCount: 0,
          status: 'ACTIVE'
        }
      ]);
    } catch (error) {
      console.error('Error loading slots:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSlotData({
      ...slotData,
      [name]: value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!slotData.date) {
      setError('Please select a date');
      return;
    }

    if (!slotData.startTime || !slotData.endTime) {
      setError('Please select start and end time');
      return;
    }

    const selectedDate = new Date(slotData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setError('Cannot create slots for past dates');
      return;
    }

    const [startHour, startMin] = slotData.startTime.split(':').map(Number);
    const [endHour, endMin] = slotData.endTime.split(':').map(Number);
    
    if (startHour > endHour || (startHour === endHour && startMin >= endMin)) {
      setError('End time must be after start time');
      return;
    }

    try {
      // TODO: Submit to backend
      // await slotService.createSlots(slotData);

      setSuccess('✓ Slots created successfully!');
      setSlotData({
        date: '',
        startTime: '',
        endTime: '',
        slotDuration: '30',
        maxPatients: '1'
      });
      loadSlots();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError('Failed to create slots: ' + err.toString());
    }
  };

  const handleDeleteSlot = async () => {
    if (!window.confirm('Are you sure you want to delete this slot?')) {
      return;
    }

    try {
      // TODO: Delete from backend
      // await slotService.deleteSlot(slotId);
      
      setSuccess('✓ Slot deleted successfully!');
      loadSlots();
    } catch (err) {
      setError('Failed to delete slot: ' + err.toString());
    }
  };

  const calculateTotalSlots = () => {
    if (!slotData.startTime || !slotData.endTime) return 0;
    
    const [startHour, startMin] = slotData.startTime.split(':').map(Number);
    const [endHour, endMin] = slotData.endTime.split(':').map(Number);
    
    const totalMinutes = (endHour * 60 + endMin) - (startHour * 60 + startMin);
    return Math.floor(totalMinutes / parseInt(slotData.slotDuration));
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
            <h2>🕐 Create Appointment Slots</h2>
            <p>Manage your availability by creating time slots</p>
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

          <div className="slots-layout">
            <div className="slot-form-section">
              <div className="form-card slots-form-card">
                <h3>Create New Slots</h3>
                <p className="form-description">
                  Set your availability by creating appointment slots
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={slotData.date}
                      onChange={handleChange}
                      className="form-input"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Start Time *</label>
                      <input
                        type="time"
                        name="startTime"
                        value={slotData.startTime}
                        onChange={handleChange}
                        className="form-input"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>End Time *</label>
                      <input
                        type="time"
                        name="endTime"
                        value={slotData.endTime}
                        onChange={handleChange}
                        className="form-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Slot Duration (minutes) *</label>
                      <select
                        name="slotDuration"
                        value={slotData.slotDuration}
                        onChange={handleChange}
                        className="form-input"
                        required
                      >
                        <option value="15">15 minutes</option>
                        <option value="20">20 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="45">45 minutes</option>
                        <option value="60">60 minutes</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Max Patients per Slot *</label>
                      <select
                        name="maxPatients"
                        value={slotData.maxPatients}
                        onChange={handleChange}
                        className="form-input"
                        required
                      >
                        <option value="1">1 patient</option>
                        <option value="2">2 patients</option>
                        <option value="3">3 patients</option>
                      </select>
                    </div>
                  </div>

                  {slotData.startTime && slotData.endTime && (
                    <div className="slot-preview">
                      <h4>Slot Preview</h4>
                      <div className="preview-info">
                        <span className="preview-label">Total Slots:</span>
                        <span className="preview-value">{calculateTotalSlots()}</span>
                      </div>
                      <div className="preview-info">
                        <span className="preview-label">Time Range:</span>
                        <span className="preview-value">
                          {slotData.startTime} - {slotData.endTime}
                        </span>
                      </div>
                      <div className="preview-info">
                        <span className="preview-label">Duration:</span>
                        <span className="preview-value">{slotData.slotDuration} mins each</span>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="submit-btn"
                  >
                    ✓ Create Slots
                  </button>
                </form>
              </div>
            </div>

            <div className="slots-list-section">
              <div className="slots-card">
                <h3>Your Scheduled Slots</h3>

                {loading && <LoadingSpinner />}

                {!loading && slots.length === 0 && (
                  <div className="empty-slots">
                    <div className="empty-icon">🕐</div>
                    <p>No slots created yet</p>
                  </div>
                )}

                {!loading && slots.length > 0 && (
                  <div className="slots-list">
                    {slots.map(slot => (
                      <div key={slot.id} className="slot-card">
                        <div className="slot-header">
                          <div className="slot-date">
                            <span className="date-icon">📅</span>
                            <span className="date-text">{slot.date}</span>
                          </div>
                          <span className={`slot-status ${slot.status.toLowerCase()}`}>
                            {slot.status}
                          </span>
                        </div>

                        <div className="slot-details">
                          <div className="slot-detail-row">
                            <span className="detail-icon">🕐</span>
                            <span className="detail-text">
                              {slot.startTime} - {slot.endTime}
                            </span>
                          </div>
                          <div className="slot-detail-row">
                            <span className="detail-icon">⏱️</span>
                            <span className="detail-text">
                              {slot.slotDuration} mins duration
                            </span>
                          </div>
                          <div className="slot-detail-row">
                            <span className="detail-icon">👥</span>
                            <span className="detail-text">
                              Max {slot.maxPatients} patient(s) per slot
                            </span>
                          </div>
                          <div className="slot-detail-row">
                            <span className="detail-icon">📊</span>
                            <span className="detail-text">
                              {slot.bookedCount} bookings
                            </span>
                          </div>
                        </div>

                        <div className="slot-actions">
                          <button
                            className="action-btn delete-btn"
                            onClick={() => handleDeleteSlot(slot.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="info-section">
            <div className="info-card">
              <h4>📌 Important Information</h4>
              <ul>
                <li>Create slots at least 24 hours in advance</li>
                <li>You can delete slots if there are no bookings</li>
                <li>Patients can book appointments from available slots</li>
                <li>Slot duration determines consultation time</li>
                <li>You'll receive notifications for new bookings</li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CreateSlots;