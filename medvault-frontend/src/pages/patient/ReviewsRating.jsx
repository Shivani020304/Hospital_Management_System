import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import reviewService from '../../services/reviewService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { PATIENT_MENU } from '../../utils/constants';

function ReviewsRating() {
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
      const [reviewsData, completedAppointmentsData] = await Promise.all([
        reviewService.getPatientReviews(),
        reviewService.getCompletedAppointments()
      ]);
      setReviews(reviewsData);
      setCompletedAppointments(completedAppointmentsData);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    } finally {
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
      await reviewService.submitReview({
        appointmentId: selectedAppointment.appointmentId,
        rating: reviewData.rating,
        comments: reviewData.comments
      });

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
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            className={`text-2xl cursor-pointer transition-colors ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            } ${interactive ? 'hover:text-yellow-500' : ''}`}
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
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">🏥 MedVault</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">👤 {user.firstName} {user.lastName}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <Sidebar menuItems={PATIENT_MENU} />

        <main className="flex-1 p-6">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">⭐ Reviews & Ratings</h2>
            <p className="text-gray-600">Rate your experience with doctors</p>
          </div>

          {showReviewForm && selectedAppointment && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Write Review for {selectedAppointment.doctor}</h3>
                <button
                  className="text-gray-500 hover:text-gray-700 text-xl"
                  onClick={() => setShowReviewForm(false)}
                >
                  ✗
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Rating *</label>
                  {renderStars(reviewData.rating, true)}
                  <p className="text-sm text-gray-600 mt-1">
                    {reviewData.rating === 5 && 'Excellent'}
                    {reviewData.rating === 4 && 'Very Good'}
                    {reviewData.rating === 3 && 'Good'}
                    {reviewData.rating === 2 && 'Fair'}
                    {reviewData.rating === 1 && 'Poor'}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Feedback *</label>
                  <textarea
                    value={reviewData.comments}
                    onChange={(e) => setReviewData({...reviewData, comments: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Share your experience with this doctor..."
                    rows="6"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  ✓ Submit Review
                </button>
              </form>
            </div>
          )}

          {completedAppointments.filter(a => !a.hasReview).length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold mb-4">Pending Reviews</h3>
              <p className="text-gray-600 mb-4">
                You have completed appointments that haven't been reviewed yet
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                {completedAppointments.filter(a => !a.hasReview).map(appointment => (
                  <div key={appointment.appointmentId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-gray-900">{appointment.doctor}</h4>
                        <p className="text-gray-600">📅 Appointment: {appointment.date}</p>
                      </div>
                      <button
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        onClick={() => handleStartReview(appointment)}
                      >
                        ✏️ Write Review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">Your Reviews ({reviews.length})</h3>

            {loading && <LoadingSpinner message="Loading reviews..." />}

            {!loading && reviews.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">⭐</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Reviews Yet</h3>
                <p className="text-gray-600">Your reviews will appear here after completing appointments</p>
              </div>
            )}

            {!loading && reviews.length > 0 && (
              <div className="space-y-4">
                {reviews.map(review => (
                  <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.doctor}</h4>
                        <p className="text-gray-600 text-sm">{review.specialization}</p>
                      </div>
                      {renderStars(review.rating)}
                    </div>

                    <p className="text-gray-600 text-sm mb-3">📅 Reviewed on: {review.date}</p>

                    <div className="text-gray-700">
                      <p>{review.comments}</p>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors">
                        ✏️ Edit
                      </button>
                      <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors">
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

export default ReviewsRating;
