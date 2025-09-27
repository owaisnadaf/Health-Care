import api from './api';
import { Appointment, CreateAppointmentData, UpdateAppointmentData } from '@/types/appointment';

export interface AppointmentResponse {
  status: string;
  data: {
    appointment: Appointment;
  };
}

export interface AppointmentsResponse {
  status: string;
  results: number;
  data: {
    appointments: Appointment[];
  };
}

export const appointmentService = {
  // Get all appointments for the current practitioner
  getAppointments: async (): Promise<AppointmentsResponse> => {
    const response = await api.get('/appointments');
    return response.data;
  },

  // Get appointments by date range
  getAppointmentsByDate: async (startDate: string, endDate: string): Promise<AppointmentsResponse> => {
    const response = await api.get(`/appointments?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  },

  // Get a specific appointment
  getAppointment: async (id: string): Promise<AppointmentResponse> => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  // Create a new appointment
  createAppointment: async (appointmentData: CreateAppointmentData): Promise<AppointmentResponse> => {
    const response = await api.post('/appointments', appointmentData);
    return response.data;
  },

  // Update an appointment
  updateAppointment: async (id: string, appointmentData: UpdateAppointmentData): Promise<AppointmentResponse> => {
    const response = await api.put(`/appointments/${id}`, appointmentData);
    return response.data;
  },

  // Delete an appointment
  deleteAppointment: async (id: string): Promise<void> => {
    await api.delete(`/appointments/${id}`);
  },

  // Get available time slots for a specific date
  getAvailableSlots: async (date: string): Promise<{ slots: string[] }> => {
    const response = await api.get(`/appointments/available-slots?date=${date}`);
    return response.data;
  },
};