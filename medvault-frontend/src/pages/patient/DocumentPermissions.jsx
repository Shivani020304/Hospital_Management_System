// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import authService from '../../services/authService';
// import Sidebar from '../../components/Sidebar';
// import LoadingSpinner from '../../components/LoadingSpinner';
// import { PATIENT_MENU } from '../../utils/constants';
// import '../../styles/Permissions.css';

// function DocumentPermissions() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [permissions, setPermissions] = useState([]);
//   const [doctors, setDoctors] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [showGrantForm, setShowGrantForm] = useState(false);

//   const [grantData, setGrantData] = useState({
//     doctorId: '',
//     accessLevel: 'VIEW',
//     expiryDate: '',
//     specificRecords: []
//   });

//   // Sample data
//   const samplePermissions = [
//     {
//       id: 1,
//       doctor: 'Dr. Sarah Smith',
//       specialization: 'Cardiologist',
//       accessLevel: 'FULL',
//       grantedOn: '2024-10-20',
//       expiresOn: '2025-10-20',
//       status: 'ACTIVE',
//       recordsAccess: 'All Records'
//     },
//     {
//       id: 2,
//       doctor: 'Dr. John Doe',
//       specialization: 'General Physician',
//       accessLevel: 'VIEW',
//       grantedOn: '2024-10-15',
//       expiresOn: '2024-12-15',
//       status: 'ACTIVE',
//       recordsAccess: 'Prescriptions Only'
//     },
//     {
//       id: 3,
//       doctor: 'Dr. Emily Brown',
//       specialization: 'Dermatologist',
//       accessLevel: 'VIEW',
//       grantedOn: '2024-09-01',
//       expiresOn: '2024-10-01',
//       status: 'EXPIRED',
//       recordsAccess: 'Lab Reports'
//     }
//   ];

//   const sampleDoctors = [
//     { doctorId: 1, name: 'Dr. Sarah Smith', specialization: 'Cardiologist' },
// { doctorId: 2, name: 'Dr. John Doe', specialization: 'General Physician' },
// { doctorId: 3, name: 'Dr. Emily Brown', specialization: 'Dermatologist' }
// ];
// useEffect(() => {
// if (!authService.isAuthenticated()) {
// navigate('/login');
// return;
// }
// const userData = authService.getCurrentUser();
// setUser(userData);
// loadData();
// }, [navigate]);
// const loadData = async () => {
// try {
// setLoading(true);
// // TODO: Load from API
//   setTimeout(() => {
//     setPermissions(samplePermissions);
//     setDoctors(sampleDoctors);
//     setLoading(false);
//   }, 500);
  
// } catch (error) {
//   console.error('Error loading data:', error);
//   setLoading(false);
// }
// };
// const handleGrantAccess = async (e) => {
// e.preventDefault();
// if (!grantData.doctorId) {
//   alert('Please select a doctor');
//   return;
// }

// try {
//   // TODO: Grant access via API
//   // await permissionService.grantAccess(grantData);

//   alert('✓ Access granted successfully!');
//   setShowGrantForm(false);
//   setGrantData({
//     doctorId: '',
//     accessLevel: 'VIEW',
//     expiryDate: '',
//     specificRecords: []
//   });
//   loadData();
  
// } catch (error) {
//   alert('Failed to grant access: ' + error.toString());
// }
// };
// const handleRevokeAccess = async (permissionId) => {
// if (!confirm('Are you sure you want to revoke this access?')) {
// return;
// }try {
//   // TODO: Revoke via API
//   // await permissionService.revokeAccess(permissionId);

//   alert('✓ Access revoked successfully!');
//   loadData();
  
// } catch (error) {
//   alert('Failed to revoke access: ' + error.toString());
// }
// };
// const getAccessLevelColor = (level) => {
// const colors = {
// FULL: '#e74c3c',
// EDIT: '#f39c12',
// VIEW: '#27ae60'
// };
// return colors[level] || '#999';
// };
// const getStatusColor = (status) => {
// const colors = {
// ACTIVE: '#27ae60',
// EXPIRED: '#95a5a6',
// REVOKED: '#e74c3c'
// };
// return colors[status] || '#999';
// };
// const handleLogout = () => {
// authService.logout();
// navigate('/login');
// };
// if (!user) return <LoadingSpinner />;
// return (
// <div className="dashboard-container">
// <header className="dashboard-header">
// <div className="header-content">
// <h1>🏥 MedVault</h1>
// <div className="header-right">
// <span className="user-name">👤 {user.firstName} {user.lastName}</span>
// <button onClick={handleLogout} className="logout-btn">
// Logout
// </button>
// </div>
// </div>
// </header>
//   <div className="dashboard-content">
//     <Sidebar menuItems={PATIENT_MENU} />

//     <main className="dashboard-main">
//       <div className="page-title">
//         <h2>🔐 Document Access Permissions</h2>
//         <p>Control who can access your medical records</p>
//       </div>

//       <div className="permissions-actions">
//         <button 
//           className="grant-access-btn"
//           onClick={() => setShowGrantForm(!showGrantForm)}
//         >
//           {showGrantForm ? '✗ Cancel' : '➕ Grant Access to Doctor'}
//         </button>
//       </div>

//       {showGrantForm && (
//         <div className="grant-form-card">
//           <h3>Grant Document Access</h3>
//           <form onSubmit={handleGrantAccess}>
//             <div className="form-group">
//               <label>Select Doctor *</label>
//               <select
//                 value={grantData.doctorId}
//                 onChange={(e) => setGrantData({...grantData, doctorId: e.target.value})}
//                 className="form-input"
//                 required
//               >
//                 <option value="">Choose a doctor...</option>
//                 {doctors.map(doctor => (
//                   <option key={doctor.doctorId} value={doctor.doctorId}>
//                     {doctor.name} - {doctor.specialization}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Access Level *</label>
//               <select
//                 value={grantData.accessLevel}
//                 onChange={(e) => setGrantData({...grantData, accessLevel: e.target.value})}
//                 className="form-input"
//                 required
//               >
//                 <option value="VIEW">View Only - Doctor can view records</option>
//                 <option value="EDIT">Edit - Doctor can add/edit records</option>
//                 <option value="FULL">Full Access - Complete access to all records</option>
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Access Expiry Date *</label>
//               <input
//                 type="date"
//                 value={grantData.expiryDate}
//                 onChange={(e) => setGrantData({...grantData, expiryDate: e.target.value})}
//                 className="form-input"
//                 min={new Date().toISOString().split('T')[0]}
//                 required
//               />
//               <p className="helper-text">
//                 Access will automatically expire on this date
//               </p>
//             </div>

//             <div className="form-group">
//               <label>Specific Records (Optional)</label>
//               <div className="checkbox-group">
//                 <label className="checkbox-label">
//                   <input type="checkbox" />
//                   <span>Lab Reports</span>
//                 </label>
//                 <label className="checkbox-label">
//                   <input type="checkbox" />
//                   <span>Prescriptions</span>
//                 </label>
//                 <label className="checkbox-label">
//                   <input type="checkbox" />
//                   <span>Scans & X-Rays</span>
//                 </label>
//                 <label className="checkbox-label">
//                   <input type="checkbox" />
//                   <span>Diagnosis Reports</span>
//                 </label>
//               </div>
//               <p className="helper-text">
//                 Leave unchecked to grant access to all record types
//               </p>
//             </div>

//             <button type="submit" className="submit-btn">
//               ✓ Grant Access
//             </button>
//           </form>
//         </div>
//       )}

//       <div className="permissions-section">
//         <h3>Active & Past Permissions ({permissions.length})</h3>

//         {loading && <LoadingSpinner message="Loading permissions..." />}

//         {!loading && permissions.length === 0 && (
//           <div className="empty-state">
//             <div className="empty-icon">🔐</div>
//             <h3>No Permissions Granted Yet</h3>
//             <p>You haven't given any doctor access to your records</p>
//           </div>
//         )}

//         {!loading && permissions.length > 0 && (
//           <div className="permissions-grid">
//             {permissions.map(permission => (
//               <div key={permission.id} className="permission-card">
//                 <div className="permission-header">
//                   <div className="doctor-info">
//                     <div className="doctor-avatar">👨‍⚕️</div>
//                     <div>
//                       <h4>{permission.doctor}</h4>
//                       <p className="specialization">{permission.specialization}</p>
//                     </div>
//                   </div>
//                   <div className="permission-badges">
//                     <span 
//                       className="access-badge"
//                       style={{ backgroundColor: getAccessLevelColor(permission.accessLevel) }}
//                     >
//                       {permission.accessLevel}
//                     </span>
//                     <span 
//                       className="status-badge"
//                       style={{ backgroundColor: getStatusColor(permission.status) }}
//                     >
//                       {permission.status}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="permission-details">
//                   <div className="detail-row">
//                     <span className="detail-icon">📁</span>
//                     <span className="detail-label">Records Access:</span>
//                     <span className="detail-value">{permission.recordsAccess}</span>
//                   </div>
//                   <div className="detail-row">
//                     <span className="detail-icon">📅</span>
//                     <span className="detail-label">Granted On:</span>
//                     <span className="detail-value">{permission.grantedOn}</span>
//                   </div>
//                   <div className="detail-row">
//                     <span className="detail-icon">⏰</span>
//                     <span className="detail-label">Expires On:</span>
//                     <span className="detail-value">{permission.expiresOn}</span>
//                   </div>
//                 </div>

//                 {permission.status === 'ACTIVE' && (
//                   <div className="permission-actions">
//                     <button className="action-btn view-btn">
//                       👁️ View Details
//                     </button>
//                     <button className="action-btn edit-btn">
//                       ✏️ Modify Access
//                     </button>
//                     <button 
//                       className="action-btn revoke-btn"
//                       onClick={() => handleRevokeAccess(permission.id)}
//                     >
//                       🚫 Revoke Access
//                     </button>
//                   </div>
//                 )}

//                 {permission.status === 'EXPIRED' && (
//                   <div className="expired-notice">
//                     ⚠️ This permission has expired
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="info-section">
//         <div className="info-card">
//           <h4>📌 Important Information</h4>
//           <ul>
//             <li>You can revoke access at any time</li>
//             <li>Doctors will be notified when access is granted or revoked</li>
//             <li>All access activities are logged for your security</li>
//             <li>You'll receive notifications when doctors access your records</li>
//             <li>Expired permissions are automatically deactivated</li>
//           </ul>
//         </div>
//       </div>
//     </main>
//   </div>
// </div>
// );
// }
// export default DocumentPermissions;