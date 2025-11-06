import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';
import '../../styles/Reviews.css';

function Reviews() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [completedAppointments, setCompletedAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [reviewData, setReviewData] = useState({
    rating: 5,
    comments: ''
  });

  // Sample data
  const sampleReviews = [
    {
      id: 1,
      doctor: 'Dr. Sarah Smith',
      specialization: 'Cardiologist',
      date: '2024-10-20',
      rating: 5,
      comments: 'Excellent doctor! Very thorough examination and clear explanations.'
    },
    {
      id: 2,
      doctor: 'Dr. John Doe',
      specialization: 'General Physician',
      date: '2024-10-15',
      rating: 4,
      comments: 'Good consultation, professional and caring.'
    }
  ];

  const sampleCompletedAppointments = [
    {
      appointmentId: 1,
      doctor: 'Dr. Sarah Smith',
      date: '2024-10-25',
      hasReview: false
    }
  ];

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadData();
  }, [navigate]);

  const loadData = async () => {
    try {
      setLoading(true);
      // TODO: Load actual data from API
      
      setTimeout(() => {
        setReviews(sampleReviews);
        setCompletedAppointments(sampleCompletedAppointments);
        setLoading(false);
      }, 500);
      
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const handleStartReview = (appointment) => {
    setSelectedAppointment(appointment);
    setShowReviewForm(true);
    setReviewData({ rating: 5, comments: '' });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!reviewData.comments.trim()) {
      alert('Please provide your feedback');
      return;
    }

    try {
      // TODO: Submit review to backend
      // await reviewService.submitReview(selectedAppointment.appointmentId, reviewData);

      alert('✓ Thank you for your feedback!');
      setShowReviewForm(false);
      setSelectedAppointment(null);
      loadData();
      
    } catch (error) {
      alert('Failed to submit review: ' + error.toString());
    }
  };

  const renderStars = (rating, interactive = false) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            className={`star ${star <= rating ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
            onClick={() => interactive && setReviewData({...reviewData, rating: star})}
          >
            ⭐
          </span>
        ))}
      </div>
    );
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
            <h2>⭐ Reviews & Ratings</h2>
            <p>Rate your experience with doctors</p>
          </div>

          {showReviewForm && selectedAppointment && (
            <div className="review-form-card">
              <div className="form-header">
                <h3>Write Review for {selectedAppointment.doctor}</h3>
                <button 
                  className="close-btn"
                  onClick={() => setShowReviewForm(false)}
                >
                  ✗
                </button>
              </div>

              <form onSubmit={handleSubmitReview}>
                <div className="form-group">
                  <label>Your Rating *</label>
                  {renderStars(reviewData.rating, true)}
                  <p className="rating-text">
                    {reviewData.rating === 5 && 'Excellent'}
                    {reviewData.rating === 4 && 'Very Good'}
                    {reviewData.rating === 3 && 'Good'}
                    {reviewData.rating === 2 && 'Fair'}
                    {reviewData.rating === 1 && 'Poor'}
                  </p>
                </div>

                <div className="form-group">
                  <label>Your Feedback *</label>
                  <textarea
                    value={reviewData.comments}
                    onChange={(e) => setReviewData({...reviewData, comments: e.target.value})}
                    className="form-input form-textarea"
                    placeholder="Share your experience with this doctor..."
                    rows="6"
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  ✓ Submit Review
                </button>
              </form>
            </div>
          )}

          {completedAppointments.filter(a => !a.hasReview).length > 0 && (
            <div className="pending-reviews-section">
              <h3>Pending Reviews</h3>
              <p className="section-description">
                You have completed appointments that haven't been reviewed yet
              </p>
              
              <div className="pending-reviews-grid">
                {completedAppointments.filter(a => !a.hasReview).map(appointment => (
                  <div key={appointment.appointmentId} className="pending-review-card">
                    <div className="appointment-info">
                      <h4>{appointment.doctor}</h4>
                      <p>📅 Appointment: {appointment.date}</p>
                    </div>
                    <button 
                      className="review-btn"
                      onClick={() => handleStartReview(appointment)}
                    >
                      ✏️ Write Review
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="reviews-section">
            <h3>Your Reviews ({reviews.length})</h3>

            {loading && <LoadingSpinner message="Loading reviews..." />}

            {!loading && reviews.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">⭐</div>
                <h3>No Reviews Yet</h3>
                <p>Your reviews will appear here after completing appointments</p>
              </div>
            )}

            {!loading && reviews.length > 0 && (
              <div className="reviews-list">
                {reviews.map(review => (
                  <div key={review.id} className="review-card">
                    <div className="review-header">
                      <div className="doctor-info">
                        <h4>{review.doctor}</h4>
                        <p className="specialization">{review.specialization}</p>
                      </div>
                      {renderStars(review.rating)}
                    </div>

                    <p className="review-date">📅 Reviewed on: {review.date}</p>
                    
                    <div className="review-content">
                      <p>{review.comments}</p>
                    </div>

                    <div className="review-actions">
                      <button className="action-btn edit-btn">
                        ✏️ Edit
                      </button>
                      <button className="action-btn delete-btn">
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Reviews;