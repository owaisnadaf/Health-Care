import api from './api';

export interface Patient {
  _id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  contact: string;
  email?: string;
  address?: string;
  primaryDosha: 'Vata' | 'Pitta' | 'Kapha' | 'Tridoshic';
  secondaryDosha?: 'Vata' | 'Pitta' | 'Kapha';
  healthConcerns: string[];
  allergies?: string[];
  medications?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PatientResponse {
  status: string;
  data: {
    patient: Patient;
  };
}

export interface PatientsResponse {
  status: string;
  results: number;
  data: {
    patients: Patient[];
  };
}

export const patientService = {
  // Get all patients for the current user
  getPatients: async (): Promise<PatientsResponse> => {
    const response = await api.get('/patients');
    return response.data;
  },

  // Get a specific patient
  getPatient: async (id: string): Promise<PatientResponse> => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  // Create a new patient
  createPatient: async (patientData: Omit<Patient, '_id' | 'createdAt' | 'updatedAt'>): Promise<PatientResponse> => {
    const response = await api.post('/patients', patientData);
    return response.data;
  },

  // Update a patient
  updatePatient: async (id: string, patientData: Partial<Patient>): Promise<PatientResponse> => {
    const response = await api.put(`/patients/${id}`, patientData);
    return response.data;
  },

  // Delete a patient
  deletePatient: async (id: string): Promise<void> => {
    await api.delete(`/patients/${id}`);
  },
};