import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/Prescriptions.css';

function Prescriptions() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('ALL');

  // Sample prescriptions for demo
  const samplePrescriptions = [
    {
      id: 1,
      prescriptionNumber: 'RX001',
      doctor: 'Dr. Sarah Smith',
      date: '2024-10-25',
      status: 'ACTIVE',
      medicines: [
        { name: 'Amoxicillin 500mg', dosage: '1 tablet', frequency: 'Three times daily', duration: '7 days' },
        { name: 'Paracetamol 650mg', dosage: '1 tablet', frequency: 'When needed', duration: 'As required' }
      ],
      instructions: 'Take medicines after food. Complete the full course.'
    },
    {
      id: 2,
      prescriptionNumber: 'RX002',
      doctor: 'Dr. John Doe',
      date: '2024-10-15',
      status: 'EXPIRED',
      medicines: [
        { name: 'Vitamin D3', dosage: '1 capsule', frequency: 'Once daily', duration: '30 days' },
      ],
      instructions: 'Take in the morning with breakfast.'
    },
    {
      id: 3,
      prescriptionNumber: 'RX003',
      doctor: 'Dr. Sarah Smith',
      date: '2024-10-10',
      status: 'COMPLETED',
      medicines: [
        { name: 'Azithromycin 500mg', dosage: '1 tablet', frequency: 'Once daily', duration: '3 days' },
      ],
      instructions: 'Complete the full course even if symptoms improve.'
    }
  ];

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadPrescriptions();
  }, [navigate]);

  const loadPrescriptions = async () => {
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      // const data = await prescriptionService.getMyPrescriptions();
      
      setTimeout(() => {
        setPrescriptions(samplePrescriptions);
        setLoading(false);
      }, 500);
      
    } catch (error) {
      console.error('Error loading prescriptions:', error);
      setLoading(false);
    }
  };

  const getFilteredPrescriptions = () => {
    if (filter === 'ALL') return prescriptions;
    return prescriptions.filter(p => p.status === filter);
  };

  const getStatusColor = (status) => {
    const colors = {
      ACTIVE: '#27ae60',
      EXPIRED: '#e74c3c',
      COMPLETED: '#3498db'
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
            <h2>💊 My Prescriptions</h2>
            <p>View and manage your prescriptions from doctors</p>
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilter('ALL')}
            >
              All ({prescriptions.length})
            </button>
            <button
              className={`filter-btn ${filter === 'ACTIVE' ? 'active' : ''}`}
              onClick={() => setFilter('ACTIVE')}
            >
              Active ({prescriptions.filter(p => p.status === 'ACTIVE').length})
            </button>
            <button
              className={`filter-btn ${filter === 'COMPLETED' ? 'active' : ''}`}
              onClick={() => setFilter('COMPLETED')}
            >
              Completed ({prescriptions.filter(p => p.status === 'COMPLETED').length})
            </button>
            <button
              className={`filter-btn ${filter === 'EXPIRED' ? 'active' : ''}`}
              onClick={() => setFilter('EXPIRED')}
            >
              Expired ({prescriptions.filter(p => p.status === 'EXPIRED').length})
            </button>
          </div>

          {loading && <LoadingSpinner message="Loading prescriptions..." />}

          {!loading && getFilteredPrescriptions().length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">💊</div>
              <h3>No Prescriptions Found</h3>
              <p>Your prescriptions from doctors will appear here</p>
            </div>
          )}

          {!loading && getFilteredPrescriptions().length > 0 && (
            <div className="prescriptions-list">
              {getFilteredPrescriptions().map(prescription => (
                <div key={prescription.id} className="prescription-card">
                  <div className="prescription-header">
                    <div className="prescription-info">
                      <h3>Prescription #{prescription.prescriptionNumber}</h3>
                      <p className="prescription-doctor">👨‍⚕️ {prescription.doctor}</p>
                      <p className="prescription-date">📅 {prescription.date}</p>
                    </div>
                    <span 
                      className="prescription-status"
                      style={{ backgroundColor: getStatusColor(prescription.status) }}
                    >
                      {prescription.status}
                    </span>
                  </div>

                  <div className="medicines-section">
                    <h4>Medicines Prescribed:</h4>
                    <div className="medicines-list">
                      {prescription.medicines.map((medicine, index) => (
                        <div key={index} className="medicine-item">
                          <div className="medicine-icon">💊</div>
                          <div className="medicine-details">
                            <h5>{medicine.name}</h5>
                            <div className="medicine-info">
                              <span>📋 Dosage: {medicine.dosage}</span>
                              <span>🕐 Frequency: {medicine.frequency}</span>
                              <span>⏱️ Duration: {medicine.duration}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="instructions-section">
                    <h4>Instructions:</h4>
                    <p className="instructions-text">{prescription.instructions}</p>
                  </div>

                  <div className="prescription-actions">
                    <button className="action-btn view-btn">
                      👁️ View Full Prescription
                    </button>
                    <button className="action-btn download-btn">
                      ⬇️ Download PDF
                    </button>
                    <button className="action-btn print-btn">
                      🖨️ Print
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

export default Prescriptions;