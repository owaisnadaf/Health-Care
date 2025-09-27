export interface Appointment {
  _id: string;
  patientId: string;           // Reference to patient
  patientName: string;         // For easy display without joining data
  date: string;                // ISO date string "2024-01-15"
  startTime: string;           // "14:30" 24-hour format
  endTime: string;             // "15:00" 24-hour format
  duration: number;            // in minutes (30, 60, etc.)
  type: 'consultation' | 'follow-up' | 'assessment' | 'panchakarma';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  notes?: string;
  practitionerId: string;      // Your user ID
  createdAt: string;
  updatedAt: string;
}

// For creating new appointments (excludes auto-generated fields)
export type CreateAppointmentData = Omit<Appointment, '_id' | 'createdAt' | 'updatedAt'>;

// For updating appointments (all fields optional)
export type UpdateAppointmentData = Partial<CreateAppointmentData>;