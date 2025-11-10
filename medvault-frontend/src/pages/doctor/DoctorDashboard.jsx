// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import authService from '../../services/authService';
// import appointmentService from '../../services/appointmentService';
// import '../../styles/Dashboard.css';

// function DoctorDashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [stats, setStats] = useState(null);
//   const [pendingAppointments, setPendingAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [actionLoading, setActionLoading] = useState(null); // Track which appointment is being processed

//   useEffect(() => {
//     if (!authService.isAuthenticated()) {
//       navigate('/login');
//       return;
//     }

//     const userData = authService.getCurrentUser();
//     setUser(userData);

//     loadDashboardData();
//   }, [navigate]);

//   const loadDashboardData = async () => {
//     try {
//       setLoading(true);
      
//       // Fetch statistics
//       const statsData = await appointmentService.getDoctorStats();
//       setStats(statsData);
      
//       // Fetch pending appointments
//       const pendingData = await appointmentService.getDoctorPendingAppointments();
//       setPendingAppointments(pendingData);
      
//     } catch (error) {
//       console.error('Error loading dashboard:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConfirmAppointment = async (appointmentId) => {
//     try {
//       setActionLoading(appointmentId);
//       await appointmentService.confirmAppointment(appointmentId);
      
//       // Show success message
//       alert('Appointment confirmed successfully!');
      
//       // Reload data
//       loadDashboardData();
//     } catch (error) {
//       alert('Failed to confirm appointment: ' + error);
//     } finally {
//       setActionLoading(null);
//     }
//   };

//   const handleRejectAppointment = async (appointmentId) => {
//     if (!window.confirm('Are you sure you want to reject this appointment?')) {
//       return;
//     }

//     try {
//       setActionLoading(appointmentId);
//       await appointmentService.rejectAppointment(appointmentId);
      
//       alert('Appointment rejected');
      
//       // Reload data
//       loadDashboardData();
//     } catch (error) {
//       alert('Failed to reject appointment: ' + error);
//     } finally {
//       setActionLoading(null);
//     }
//   };

//   const handleLogout = () => {
//     authService.logout();
//     navigate('/login');
//   };

//   if (!user) return <div>Loading...</div>;

//   return (
//     <div className="dashboard-container">
//       {/* Header */}
//       <header className="dashboard-header doctor-header">
//         <div className="header-content">
//           <h1>MedVault - Doctor Portal</h1>
//           <div className="header-right">
//             <span className="user-name">Dr. {user.firstName} {user.lastName}</span>
//             <button onClick={handleLogout} className="logout-btn">
//               Logout
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <div className="dashboard-content">
//         {/* Sidebar */}
//         <aside className="dashboard-sidebar">
//           <nav>
//             <ul>
          

//               <li className="active">
//                 <span>📊 Dashboard</span>
//               </li>
//               <li onClick={() => navigate('/doctor/appointments')}>
//                 <span>📅 All Appointments</span>
//               </li>
//               <li onClick={() => navigate('/doctor/patient')}>
//                  <span>👥 Patients</span>
//               </li>
//               <li onClick={() => navigate('/doctor/prescriptions')}>
//                  <span>📝 Prescriptions</span>
//               </li>
//               <li onClick={() => navigate('/doctor/schedule')}>
//                 <span>⏰ Schedule</span>
//               </li>
//               <li onClick={() => navigate('/doctor/profile')}>
//                 <span>👤 Profile</span>
//               </li>
//             </ul>
//           </nav>
//         </aside>

//         {/* Main Area */}
//         <main className="dashboard-main">
//           {/* Welcome Card */}
//           <div className="welcome-card doctor-welcome">
//             <h2>Welcome, Dr. {user.firstName}!</h2>
//             <p>Manage your patients and appointments efficiently</p>
//           </div>

//           {/* Loading State */}
//           {loading && (
//             <div className="loading-message">Loading dashboard data...</div>
//           )}

//           {/* Stats Cards */}
//           {!loading && stats && (
//             <div className="stats-grid">
//               <div className="stat-card doctor-stat">
//                 <div className="stat-icon">⏳</div>
//                 <div className="stat-content">
//                   <h3>{stats.pendingAppointments || 0}</h3>
//                   <p>Pending Requests</p>
//                 </div>
//               </div>

//               <div className="stat-card doctor-stat">
//                 <div className="stat-icon">📅</div>
//                 <div className="stat-content">
//                   <h3>{stats.confirmedAppointments || 0}</h3>
//                   <p>Upcoming Appointments</p>
//                 </div>
//               </div>

//               <div className="stat-card doctor-stat">
//                 <div className="stat-icon">✅</div>
//                 <div className="stat-content">
//                   <h3>{stats.completedAppointments || 0}</h3>
//                   <p>Completed</p>
//                 </div>
//               </div>

//               <div className="stat-card doctor-stat">
//                 <div className="stat-icon">📊</div>
//                 <div className="stat-content">
//                   <h3>{stats.totalAppointments || 0}</h3>
//                   <p>Total Consultations</p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Pending Appointments Section */}
//           <div className="pending-section">
//             <div className="section-header">
//               <h3>⏳ Pending Appointment Requests</h3>
//               <span className="badge">{pendingAppointments.length} requests</span>
//             </div>

//             {!loading && pendingAppointments.length === 0 && (
//               <div className="empty-pending">
//                 <p>✅ No pending requests at the moment</p>
//               </div>
//             )}

//             {!loading && pendingAppointments.length > 0 && (
//               <div className="pending-appointments-grid">
//                 {pendingAppointments.map(appointment => (
//                   <div key={appointment.appointmentId} className="pending-appointment-card">
//                     {/* Patient Info */}
//                     <div className="pending-card-header">
//                       <div className="patient-info">
//                         <div className="patient-avatar">👤</div>
//                         <div>
//                           <h4>{appointment.patientName}</h4>
//                           <p className="patient-id">Patient ID: #{appointment.patientId}</p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Appointment Details */}
//                     <div className="pending-card-body">
//                       <div className="detail-row">
//                         <span className="icon">📅</span>
//                         <span className="label">Date:</span>
//                         <span className="value">{appointment.appointmentDate}</span>
//                       </div>
//                       <div className="detail-row">
//                         <span className="icon">🕐</span>
//                         <span className="label">Time:</span>
//                         <span className="value">{appointment.appointmentTime}</span>
//                       </div>
//                       <div className="detail-row full-width">
//                         <span className="icon">📝</span>
//                         <span className="label">Reason:</span>
//                       </div>
//                       <div className="reason-box">
//                         {appointment.reason}
//                       </div>
//                       {appointment.notes && (
//                         <>
//                           <div className="detail-row full-width">
//                             <span className="icon">💬</span>
//                             <span className="label">Additional Notes:</span>
//                           </div>
//                           <div className="notes-box">
//                             {appointment.notes}
//                           </div>
//                         </>
//                       )}
//                       <div className="detail-row">
//                         <span className="icon">🗓️</span>
//                         <span className="label">Requested on:</span>
//                         <span className="value">{appointment.createdAt}</span>
//                       </div>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="pending-card-actions">
//                       <button
//                         className="approve-btn"
//                         onClick={() => handleConfirmAppointment(appointment.appointmentId)}
//                         disabled={actionLoading === appointment.appointmentId}
//                       >
//                         {actionLoading === appointment.appointmentId ? 'Processing...' : '✓ Approve'}
//                       </button>
//                       <button
//                         className="reject-btn"
//                         onClick={() => handleRejectAppointment(appointment.appointmentId)}
//                         disabled={actionLoading === appointment.appointmentId}
//                       >
//                         ✗ Reject
//                       </button>
//                     </div>

//                     {/* View Patient History Button */}
//                     <button className="view-history-btn">
//                       📋 View Patient History
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Quick Actions */}
//           <div className="quick-actions">
//             <h3>Quick Actions</h3>
//             <div className="actions-grid">
//               <button 
//                 className="action-btn doctor-action"
//                 onClick={() => navigate('/doctor/appointments')}
//               >
//                 <span className="action-icon">📅</span>
//                 <span>View All Appointments</span>
//               </button>
//               <button className="action-btn doctor-action">
//                 <span className="action-icon">👥</span>
//                 <span>Patient List</span>
//               </button>
//               <button className="action-btn doctor-action">
//                 <span className="action-icon">📝</span>
//                 <span>Write Prescription</span>
//               </button>
//               <button className="action-btn doctor-action">
//                 <span className="action-icon">⚙️</span>
//                 <span>Update Availability</span>
//               </button>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

// export default DoctorDashboard;


import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EmergencyRequest = () => {
  const [emergencyRequests, setEmergencyRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    location: '',
    description: '',
    urgencyLevel: 'MEDIUM'
  });

  const userId = localStorage.getItem('userId'); // Get patient ID from localStorage
  const API_URL = 'http://localhost:8080/api/emergency';

  // Fetch emergency requests on component mount
  useEffect(() => {
    fetchEmergencyRequests();
  }, []);

  const fetchEmergencyRequests = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/patient/${userId}`, {
        headers: {
          'User-Id': userId
        }
      });
      setEmergencyRequests(response.data);
    } catch (err) {
      setError('Failed to fetch emergency requests');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.location || !formData.description) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/create`, formData, {
        headers: {
          'Content-Type': 'application/json',
          'User-Id': userId
        }
      });
      
      setSuccess('Emergency request created successfully!');
      setFormData({
        location: '',
        description: '',
        urgencyLevel: 'MEDIUM'
      });
      setShowForm(false);
      fetchEmergencyRequests(); // Refresh the list
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data || 'Failed to create emergency request');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getUrgencyColor = (level) => {
    const colors = {
      LOW: 'bg-green-100 text-green-800',
      MEDIUM: 'bg-yellow-100 text-yellow-800',
      HIGH: 'bg-orange-100 text-orange-800',
      CRITICAL: 'bg-red-100 text-red-800'
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      IN_PROGRESS: 'bg-blue-100 text-blue-800',
      RESOLVED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Emergency Requests</h1>
          <p className="text-gray-600 mt-2">Manage your emergency medical assistance requests</p>
        </div>

        {/* Alert Messages */}
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">{success}</p>
              </div>
            </div>
          </div>
        )}

        {/* Create New Request Button */}
        {!showForm && (
          <div className="mb-6">
            <button
              onClick={() => setShowForm(true)}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-200 flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Create Emergency Request
            </button>
          </div>
        )}

        {/* Emergency Request Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-l-4 border-red-500">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">New Emergency Request</h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setError('');
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter your current location"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the emergency situation in detail"
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Urgency Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Urgency Level <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFormData({ ...formData, urgencyLevel: level })}
                      className={`py-3 px-4 rounded-lg font-semibold transition duration-200 ${
                        formData.urgencyLevel === level
                          ? level === 'LOW'
                            ? 'bg-green-500 text-white'
                            : level === 'MEDIUM'
                            ? 'bg-yellow-500 text-white'
                            : level === 'HIGH'
                            ? 'bg-orange-500 text-white'
                            : 'bg-red-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'Submit Emergency Request'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setError('');
                  }}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-semibold transition duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Emergency Requests List */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-red-500 to-red-600">
            <h2 className="text-xl font-bold text-white">Your Emergency Requests</h2>
          </div>

          {loading && emergencyRequests.length === 0 ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
              <p className="mt-4 text-gray-600">Loading emergency requests...</p>
            </div>
          ) : emergencyRequests.length === 0 ? (
            <div className="p-8 text-center">
              <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-4 text-gray-600 text-lg">No emergency requests found</p>
              <p className="text-gray-500 text-sm mt-2">Create your first emergency request above</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Urgency</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {emergencyRequests.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50 transition duration-150">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(request.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {request.location}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 max-w-xs">
                        <p className="truncate">{request.description}</p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getUrgencyColor(request.urgencyLevel)}`}>
                          {request.urgencyLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmergencyRequest;