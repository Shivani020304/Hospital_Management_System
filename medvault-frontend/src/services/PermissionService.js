import api from './api';
import authService from './authService';

const permissionService = {
  
  /**
   * Grant document permission to doctor
   */
  grantPermission: async (permissionData) => {
    try {
      const userId = authService.getUserId();
      const response = await api.post('/permissions/grant', permissionData, {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to grant permission';
    }
  },

  /**
   * Get patient's permissions
   */
  getPatientPermissions: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/permissions/patient', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch permissions';
    }
  },

  /**
   * Get doctor's permissions (documents they can access)
   */
  getDoctorPermissions: async () => {
    try {
      const userId = authService.getUserId();
      const response = await api.get('/permissions/doctor', {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch permissions';
    }
  },

  /**
   * Revoke permission
   */
  revokePermission: async (permissionId) => {
    try {
      const userId = authService.getUserId();
      const response = await api.put(`/permissions/${permissionId}/revoke`, {}, {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to revoke permission';
    }
  },

  /**
   * Update permission
   */
  updatePermission: async (permissionId, updateData) => {
    try {
      const userId = authService.getUserId();
      const response = await api.put(`/permissions/${permissionId}/update`, updateData, {
        headers: {
          'User-Id': userId
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to update permission';
    }
  }
};

export default permissionService;