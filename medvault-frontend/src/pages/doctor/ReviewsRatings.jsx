import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import reviewService from '../../services/reviewService';
import Sidebar from '../../components/Sidebar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { DOCTOR_MENU } from '../../utils/constants';
import '../../styles/Dashboard.css';
import '../../styles/ReviewsRatings.css';

function ReviewsRatings() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0,
    ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  });

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const userData = authService.getCurrentUser();
    setUser(userData);
    loadReviews();
  }, [navigate]);

  const loadReviews = async () => {
    try {
      setLoading(true);
      const reviewsData = await reviewService.getDoctorReviews();

      setReviews(reviewsData);

      // Calculate stats
      const totalReviews = reviewsData.length;
      const averageRating = totalReviews > 0
        ? reviewsData.reduce((sum, review) => sum + review.rating, 0) / totalReviews
        : 0;

      const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      reviewsData.forEach(review => {
        ratingDistribution[review.rating]++;
      });

      setStats({
        totalReviews,
        averageRating: Math.round(averageRating * 10) / 10,
        ratingDistribution
      });
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            className={`text-lg ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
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
      {/* Header */}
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

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <nav>
            <ul>
              <li onClick={() => navigate('/doctor/dashboard')}>
                <span>📊 Dashboard</span>
              </li>
              <li onClick={() => navigate('/doctor/appointments')}>
                <span>📅 All Appointments</span>
              </li>
              <li onClick={() => navigate('/doctor/patients')}>
                <span>👥 Patients</span>
              </li>
              <li onClick={() => navigate('/doctor/prescriptions')}>
                <span>📝 Prescriptions</span>
              </li>
              <li onClick={() => navigate('/doctor/schedule')}>
                <span>⏰ Schedule</span>
              </li>
              <li className="active">
                <span>⭐ Reviews & Ratings</span>
              </li>
              <li onClick={() => navigate('/doctor/profile')}>
                <span>👤 Profile</span>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Area */}
        <main className="dashboard-main">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">⭐ Reviews & Ratings</h2>
            <p className="text-gray-600">See what your patients are saying</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="text-3xl mr-4">📊</div>
                <div>
                  <p className="text-sm text-gray-600">Total Reviews</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalReviews}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="text-3xl mr-4">⭐</div>
                <div>
                  <p className="text-sm text-gray-600">Average Rating</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.averageRating}/5</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="text-3xl mr-4">📈</div>
                <div>
                  <p className="text-sm text-gray-600">5-Star Reviews</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.ratingDistribution[5]}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4">Rating Distribution</h3>
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map(rating => (
                <div key={rating} className="flex items-center">
                  <span className="w-8 text-sm font-medium">{rating}⭐</span>
                  <div className="flex-1 mx-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{
                          width: stats.totalReviews > 0
                            ? `${(stats.ratingDistribution[rating] / stats.totalReviews) * 100}%`
                            : '0%'
                        }}
                      ></div>
                    </div>
                  </div>
                  <span className="w-8 text-sm text-gray-600">{stats.ratingDistribution[rating]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews List */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">Patient Reviews ({reviews.length})</h3>

            {loading && <LoadingSpinner message="Loading reviews..." />}

            {!loading && reviews.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">⭐</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Reviews Yet</h3>
                <p className="text-gray-600">Your reviews will appear here once patients rate their appointments</p>
              </div>
            )}

            {!loading && reviews.length > 0 && (
              <div className="space-y-4">
                {reviews.map(review => (
                  <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.patientName}</h4>
                        <p className="text-gray-600 text-sm">Patient ID: #{review.patientId}</p>
                      </div>
                      {renderStars(review.rating)}
                    </div>

                    <p className="text-gray-600 text-sm mb-3">📅 Reviewed on: {review.date}</p>

                    <div className="text-gray-700">
                      <p>{review.comments}</p>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors">
                        📋 View Patient History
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

export default ReviewsRatings;
