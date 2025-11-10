import api from './api';
import authService from './authService';

const emergencyService = {
  
  /**
   * Create new emergency request
   */
  createEmergencyRequest: async (requestData) => {
    try {
      const userId = authService.getUserId();
      const response = await api.post('/emergency/create', requestData, {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to create emergency request';
    }
  },

  /**
   * Get patient's emergency requests
   */
  getPatientEmergencyRequests: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/emergency/patient', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch emergency requests';
    }
  },

  /**
   * Get doctor's pending emergency requests
   */
  getDoctorPendingEmergencies: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/emergency/doctor/pending', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch pending emergencies';
    }
  },

  /**
   * Respond to emergency request (Doctor)
   */
  respondToEmergency: async (emergencyId, responseData) => {
    try {
      const userId = authService.getUserId();
      const response = await api.put(`/emergency/${emergencyId}/respond`, responseData, {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to respond to emergency';
    }
  }
};

export default emergencyService;