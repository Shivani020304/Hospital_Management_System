import api from './api';

const emergencyService = {
  // Create a new emergency request
  createEmergencyRequest: async (requestData) => {
    try {
      const response = await api.post('/emergency/create', requestData);
      return response.data;
    } catch (error) {
      console.error('Error creating emergency request:', error);
      throw error;
    }
  },

  // Get emergency requests for the current patient
  getPatientEmergencyRequests: async () => {
    try {
      const userId = localStorage.getItem('userId');
      const response = await api.get(`/emergency/patient/${userId}`);
      return response.data.map(request => ({
        ...request,
        requestId: request.requestId || request.emergencyId
      }));
    } catch (error) {
      console.error('Error fetching patient emergency requests:', error);
      throw error;
    }
  },

  // Get emergency requests for the current doctor
  getDoctorEmergencyRequests: async () => {
    try {
      const response = await api.get('/emergency/doctor/pending');
      return response.data.map(request => ({
        ...request,
        requestId: request.requestId || request.emergencyId
      }));
    } catch (error) {
      console.error('Error fetching doctor emergency requests:', error);
      throw error;
    }
  },

  // Accept an emergency request (for doctors)
  acceptEmergencyRequest: async (requestId) => {
    try {
      const response = await api.put(`/emergency/accept/${requestId}`);
      return response.data;
    } catch (error) {
      console.error('Error accepting emergency request:', error);
      throw error;
    }
  },

  // Complete an emergency request
  completeEmergencyRequest: async (requestId) => {
    try {
      const response = await api.put(`/emergency/complete/${requestId}`);
      return response.data;
    } catch (error) {
      console.error('Error completing emergency request:', error);
      throw error;
    }
  },

  // Cancel an emergency request
  cancelEmergencyRequest: async (requestId) => {
    try {
      const response = await api.put(`/emergency/cancel/${requestId}`);
      return response.data;
    } catch (error) {
      console.error('Error cancelling emergency request:', error);
      throw error;
    }
  },

  // Get all emergency requests (for admin)
  getAllEmergencyRequests: async () => {
    try {
      const response = await api.get('/emergency/all');
      return response.data;
    } catch (error) {
      console.error('Error fetching all emergency requests:', error);
      throw error;
    }
  },

  // Update emergency request status
  updateEmergencyStatus: async (requestId, status) => {
    try {
      const response = await api.put(`/emergency/status/${requestId}`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating emergency status:', error);
      throw error;
    }
  }
};

export default emergencyService;
