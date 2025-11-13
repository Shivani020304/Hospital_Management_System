import api from './api';

const medicalRecordService = {
  // Get all medical records for the current patient
  getMyRecords: async (recordType = null) => {
    try {
      const params = recordType ? { recordType } : {};
      const response = await api.get('/medical-records', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching medical records:', error);
      throw error;
    }
  },

  // Get a specific medical record
  getRecord: async (recordId) => {
    try {
      const response = await api.get(`/medical-records/${recordId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching medical record:', error);
      throw error;
    }
  },

  // Upload a new medical record
  uploadRecord: async (recordData) => {
    try {
      const formData = new FormData();
      formData.append('title', recordData.title);
      formData.append('description', recordData.description);
      formData.append('recordType', recordData.recordType);
      formData.append('file', recordData.file);

      const response = await api.post('/medical-records/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading medical record:', error);
      throw error;
    }
  },

  // Delete a medical record
  deleteRecord: async (recordId) => {
    try {
      const response = await api.delete(`/medical-records/${recordId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting medical record:', error);
      throw error;
    }
  },

  // Download a medical record file
  downloadRecord: async (recordId) => {
    try {
      const response = await api.get(`/medical-records/${recordId}/download`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      console.error('Error downloading medical record:', error);
      throw error;
    }
  },

  // Find record for doctor by title and patient ID
  findRecordForDoctor: async (title, patientId) => {
    try {
      const response = await api.get('/medical-records/doctor/find', {
        params: { title, patientId }
      });
      return response.data;
    } catch (error) {
      console.error('Error finding record for doctor:', error);
      throw error;
    }
  },

  // View record for doctor
  viewRecordForDoctor: async (recordId) => {
    try {
      const response = await api.get(`/medical-records/doctor/${recordId}`);
      return response.data;
    } catch (error) {
      console.error('Error viewing medical record for doctor:', error);
      throw error;
    }
  },

  // Download record for doctor
  downloadRecordForDoctor: async (recordId) => {
    try {
      const response = await api.get(`/medical-records/doctor/${recordId}/download`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      console.error('Error downloading medical record for doctor:', error);
      throw error;
    }
  }
};

export default medicalRecordService;
