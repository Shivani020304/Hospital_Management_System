import api from './api';

const reviewService = {
  // Submit a review for a completed appointment
  submitReview: async (reviewData) => {
    try {
      const response = await api.post('/api/feedback/submit', reviewData, {
        headers: {
          'User-Id': localStorage.getItem('userId')
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error submitting review:', error);
      throw error;
    }
  },

  // Get all reviews submitted by the current patient
  getPatientReviews: async () => {
    try {
      const response = await api.get('/api/feedback/patient/' + localStorage.getItem('userId'));
      return response.data;
    } catch (error) {
      console.error('Error fetching patient reviews:', error);
      throw error;
    }
  },

  // Get completed appointments for the current patient (to show available for review)
  getCompletedAppointments: async () => {
    try {
      const response = await api.get('/api/appointments/patient/completed', {
        headers: {
          'User-Id': localStorage.getItem('userId')
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching completed appointments:', error);
      throw error;
    }
  },

  // Get doctor's average rating
  getDoctorAverageRating: async (doctorId) => {
    try {
      const response = await api.get(`/api/feedback/doctor/${doctorId}/average`);
      return response.data;
    } catch (error) {
      console.error('Error fetching doctor average rating:', error);
      throw error;
    }
  },

  // Get all reviews for the current doctor
  getDoctorReviews: async () => {
    try {
      const response = await api.get('/api/feedback/doctor/' + localStorage.getItem('userId') + '/reviews');
      return response.data;
    } catch (error) {
      console.error('Error fetching doctor reviews:', error);
      throw error;
    }
  }
};

export default reviewService;
