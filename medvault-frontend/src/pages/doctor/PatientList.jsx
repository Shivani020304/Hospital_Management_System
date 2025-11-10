import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import appointmentService from '../../services/appointmentService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { DOCTOR_MENU } from '../../utils/constants';
import '../../styles/Dashboard.css';
import '../../styles/PatientList.css';

function PatientList() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadPatients();
  }, [navigate]);

  const loadPatients = async () => {
    try {
      setLoading(true);
      
      // Get all doctor's appointments to extract unique patients
      const appointments = await appointmentService.getDoctorAppointments();
      
      // Extract unique patients from appointments
      const uniquePatients = {};
      appointments.forEach(apt => {
        if (!uniquePatients[apt.patientId]) {
          uniquePatients[apt.patientId] = {
            patientId: apt.patientId,
            patientName: apt.patientName,
            totalAppointments: 0,
            lastVisit: apt.appointmentDate,
            status: apt.status
          };
        }
        uniquePatients[apt.patientId].totalAppointments++;
        
        // Update last visit if this appointment is more recent
        if (new Date(apt.appointmentDate) > new Date(uniquePatients[apt.patientId].lastVisit)) {
          uniquePatients[apt.patientId].lastVisit = apt.appointmentDate;
        }
      });
      
      setPatients(Object.values(uniquePatients));
    } catch (error) {
      console.error('Error loading patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = patients.filter(patient =>
    patient.patientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            <h2>👥 My Patients</h2>
            <p>View and manage your patient list</p>
          </div>

          <div className="search-section">
            <input
              type="text"
              className="search-input"
              placeholder="🔍 Search patients by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="patient-count">
              Total Patients: <strong>{filteredPatients.length}</strong>
            </div>
          </div>

          {loading && <LoadingSpinner message="Loading patients..." />}

          {!loading && filteredPatients.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">👥</div>
              <h3>No Patients Found</h3>
              <p>
                {searchTerm ? 
                  'No patients match your search' : 
                  'You haven\'t consulted with any patients yet'
                }
              </p>
            </div>
          )}

          {!loading && filteredPatients.length > 0 && (
            <div className="patients-grid">
              {filteredPatients.map(patient => (
                <div key={patient.patientId} className="patient-card">
                  <div className="patient-header">
                    <div className="patient-avatar">👤</div>
                    <div className="patient-info">
                      <h3>{patient.patientName}</h3>
                      <p className="patient-id">ID: #{patient.patientId}</p>
                    </div>
                  </div>

                  <div className="patient-stats">
                    <div className="stat-item">
                      <span className="stat-icon">📅</span>
                      <div>
                        <p className="stat-label">Total Appointments</p>
                        <p className="stat-value">{patient.totalAppointments}</p>
                      </div>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">🗓️</span>
                      <div>
                        <p className="stat-label">Last Visit</p>
                        <p className="stat-value">{patient.lastVisit}</p>
                      </div>
                    </div>
                  </div>

                  <div className="patient-actions">
                    <button className="action-btn view-btn">
                      📋 View History
                    </button>
                    <button className="action-btn records-btn">
                      📁 Medical Records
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

export default PatientList;