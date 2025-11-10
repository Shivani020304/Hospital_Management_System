import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import appointmentService from "../../services/appointmentService";
import "../../styles/Appointments.css";

function PatientAppointments() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL"); // ALL, PENDING, CONFIRMED, COMPLETED, CANCELLED

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate("/login");
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);

    loadAppointments();
  }, [navigate]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const data = await appointmentService.getPatientAppointments();
      setAppointments(data);
      setFilteredAppointments(data);
    } catch (error) {
      console.error("Error loading appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter appointments when filter changes
  useEffect(() => {
    if (filter === "ALL") {
      setFilteredAppointments(appointments);
    } else {
      setFilteredAppointments(
        appointments.filter((apt) => apt.status === filter)
      );
    }
  }, [filter, appointments]);

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: "#ff9800",
      CONFIRMED: "#4caf50",
      COMPLETED: "#2196f3",
      CANCELLED: "#f44336",
    };
    return colors[status] || "#666";
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1>MedVault</h1>
          <div className="header-right">
            <span className="user-name">
              {user.firstName} {user.lastName}
            </span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <nav>
            <ul>
              <li onClick={() => navigate("/patient/dashboard")}>
                <span>📊 Dashboard</span>
              </li>
              <li onClick={() => navigate("/patient/book-appointment")}>
                <span>📅 Book Appointment</span>
              </li>
              <li className="active">
                <span>📋 My Appointments</span>
              </li>

              <li onClick={() => navigate("/patient/Medical-Records")}>
                <span>📁 Medical Records</span>
              </li>

              <li onClick={() => navigate("/patient/profile")}>
                <span>👤 Profile</span>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Area */}
        <main className="dashboard-main">
          <div className="page-title">
            <h2>My Appointments</h2>
            <p>View and manage all your appointments</p>
          </div>

          {/* Filter Buttons */}
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === "ALL" ? "active" : ""}`}
              onClick={() => setFilter("ALL")}
            >
              All ({appointments.length})
            </button>
            <button
              className={`filter-btn ${filter === "PENDING" ? "active" : ""}`}
              onClick={() => setFilter("PENDING")}
            >
              Pending (
              {appointments.filter((a) => a.status === "PENDING").length})
            </button>
            <button
              className={`filter-btn ${filter === "CONFIRMED" ? "active" : ""}`}
              onClick={() => setFilter("CONFIRMED")}
            >
              Confirmed (
              {appointments.filter((a) => a.status === "CONFIRMED").length})
            </button>
            <button
              className={`filter-btn ${filter === "COMPLETED" ? "active" : ""}`}
              onClick={() => setFilter("COMPLETED")}
            >
              Completed (
              {appointments.filter((a) => a.status === "COMPLETED").length})
            </button>
            <button
              className={`filter-btn ${filter === "CANCELLED" ? "active" : ""}`}
              onClick={() => setFilter("CANCELLED")}
            >
              Cancelled (
              {appointments.filter((a) => a.status === "CANCELLED").length})
            </button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="loading-message">Loading appointments...</div>
          )}

          {/* Appointments List */}
          {!loading && filteredAppointments.length}
          {/* 0 && ( */}
          <div className="appointments-grid">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.appointmentId}
                className="appointment-detail-card"
              >
                {/* Card Header */}
                <div className="card-header">
                  <div className="doctor-info-section">
                    <div className="doctor-avatar">👨‍⚕️</div>
                    <div>
                      <h3>{appointment.doctorName}</h3>
                      <p className="specialization-text">
                        {appointment.specialization}
                      </p>
                    </div>
                  </div>
                  <span
                    className="status-badge-large"
                    style={{
                      backgroundColor: getStatusColor(appointment.status),
                    }}
                  >
                    {appointment.status}
                  </span>
                </div>

                {/* Appointment Details */}
                <div className="card-body">
                  <div className="detail-row">
                    <span className="detail-label">📅 Date:</span>
                    <span className="detail-value">
                      {appointment.appointmentDate}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">🕐 Time:</span>
                    <span className="detail-value">
                      {appointment.appointmentTime}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">📝 Reason:</span>
                    <span className="detail-value">{appointment.reason}</span>
                  </div>
                  {appointment.notes && (
                    <div className="detail-row">
                      <span className="detail-label">💬 Notes:</span>
                      <span className="detail-value">{appointment.notes}</span>
                    </div>
                  )}
                  <div className="detail-row">
                    <span className="detail-label">🗓️ Booked on:</span>
                    <span className="detail-value">
                      {appointment.createdAt}
                    </span>
                  </div>
                </div>

                {/* Card Footer with Actions */}
                <div className="card-footer">
                  {appointment.status === "CONFIRMED" && (
                    <button className="action-button view-btn">
                      View Details
                    </button>
                  )}
                  {appointment.status === "COMPLETED" && (
                    <button className="action-button feedback-btn">
                      Leave Feedback
                    </button>
                  )}
                  {appointment.status === "PENDING" && (
                    <p className="pending-message">
                      ⏳ Waiting for doctor approval
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {!loading && filteredAppointments.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📅</div>
              <h3>No Appointments Found</h3>
              <p>
                {filter === "ALL"
                  ? "You haven't booked any appointments yet"
                  : `No ${filter.toLowerCase()} appointments`}
              </p>
              <button
                className="primary-btn"
                onClick={() => navigate("/patient/book-appointment")}
              >
                Book New Appointment
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
export default PatientAppointments;
