import api from './api';
import authService from './authService';

const appointmentService = {
  
  /**
   * Get all available doctors
   */
  getAllDoctors: async () => {
    try {
      const response = await api.get('/appointments/doctors');
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch doctors';
    }
  },

  /**
   * Book new appointment (Patient)
   */
  bookAppointment: async (appointmentData) => {
    try {
      const userId = authService.getUserId();
      const response = await api.post('/appointments/book', appointmentData, {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to book appointment';
    }
  },

  /**
   * Get patient's appointments
   */
  getPatientAppointments: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/appointments/patient', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch appointments';
    }
  },

  /**
   * Get patient dashboard statistics
   */
  getPatientStats: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/appointments/patient/stats', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch stats';
    }
  },

  /**
   * Get doctor's appointments
   */
  getDoctorAppointments: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/appointments/doctor', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch appointments';
    }
  },

  /**
   * Get doctor's pending appointments
   */
  getDoctorPendingAppointments: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/appointments/doctor/pending', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch pending appointments';
    }
  },

  /**
   * Get doctor dashboard statistics
   */
  getDoctorStats: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/appointments/doctor/stats', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch stats';
    }
  },

  /**
   * Confirm appointment (Doctor)
   */
  confirmAppointment: async (appointmentId) => {
    try {
      const userId = authService.getUserId();
      const response = await api.put(`/appointments/${appointmentId}/confirm`, {}, {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to confirm appointment';
    }
  },

  /**
   * Reject appointment (Doctor)
   */
  rejectAppointment: async (appointmentId) => {
    try {
      const userId = authService.getUserId();
      const response = await api.put(`/appointments/${appointmentId}/reject`, {}, {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to reject appointment';
    }
  }
};

export default appointmentService;