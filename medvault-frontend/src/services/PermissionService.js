import api from './api';

const permissionService = {
  // Get all permissions for the current patient
  getPatientPermissions: async () => {
    try {
      const response = await api.get('/permissions/patient');
      return response.data;
    } catch (error) {
      console.error('Error fetching patient permissions:', error);
      throw error;
    }
  },

  // Grant permission to a doctor
  grantPermission: async (permissionData) => {
    try {
      const response = await api.post('/permissions/grant', permissionData);
      return response.data;
    } catch (error) {
      console.error('Error granting permission:', error);
      throw error;
    }
  },

  // Revoke permission
  revokePermission: async (permissionId) => {
    try {
      const response = await api.put(`/permissions/${permissionId}/revoke`);
      return response.data;
    } catch (error) {
      console.error('Error revoking permission:', error);
      throw error;
    }
  },

  // Get permissions for a specific doctor
  getDoctorPermissions: async () => {
    try {
      const response = await api.get('/permissions/doctor');
      return response.data;
    } catch (error) {
      console.error('Error fetching doctor permissions:', error);
      throw error;
    }
  },

  // Update permission level
  updatePermission: async (permissionId, updateData) => {
    try {
      const response = await api.put(`/permissions/${permissionId}/update`, updateData);
      return response.data;
    } catch (error) {
      console.error('Error updating permission:', error);
      throw error;
    }
  },

  // Upload document for permission
  uploadDocument: async (permissionData) => {
    try {
      const formData = new FormData();
      formData.append('doctorId', permissionData.doctorId);
      formData.append('documentName', permissionData.documentName);
      formData.append('accessLevel', permissionData.accessLevel);
      formData.append('expiryDate', permissionData.expiryDate);
      formData.append('file', permissionData.file);

      const response = await api.post('/permissions/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading document:', error);
      throw error;
    }
  }
};

export default permissionService;
