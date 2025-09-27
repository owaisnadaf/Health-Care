import mongoose, { Document, Schema } from 'mongoose';

export interface IAppointment extends Document {
  patientId: mongoose.Types.ObjectId;
  patientName: string;
  date: string; // "YYYY-MM-DD"
  startTime: string; // "HH:MM" 24-hour format
  endTime: string; // "HH:MM" calculated
  duration: number; // minutes
  type: 'consultation' | 'follow-up' | 'assessment' | 'panchakarma';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  notes?: string;
  practitionerId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const appointmentSchema: Schema = new Schema({
  patientId: {
    type: Schema.Types.ObjectId,
    ref: 'Patient',
    required: [true, 'Patient ID is required']
  },
  patientName: {
    type: String,
    required: [true, 'Patient name is required']
  },
  date: {
    type: String,
    required: [true, 'Appointment date is required']
  },
  startTime: {
    type: String,
    required: [true, 'Start time is required']
  },
  endTime: {
    type: String,
    required: [true, 'End time is required']
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    min: [15, 'Duration must be at least 15 minutes'],
    max: [180, 'Duration cannot exceed 3 hours']
  },
  type: {
    type: String,
    enum: ['consultation', 'follow-up', 'assessment', 'panchakarma'],
    required: [true, 'Appointment type is required']
  },
  status: {
    type: String,
    enum: ['scheduled', 'confirmed', 'completed', 'cancelled', 'no-show'],
    default: 'scheduled'
  },
  notes: {
    type: String,
    default: ''
  },
  practitionerId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Practitioner ID is required']
  }
}, {
  timestamps: true
});

// Calculate endTime before saving - FIXED TYPE ISSUE
appointmentSchema.pre('save', function(this: IAppointment, next) {
  if (this.isModified('startTime') || this.isModified('duration')) {
    const [hours, minutes] = this.startTime.split(':').map(Number);
    const startDate = new Date();
    startDate.setHours(hours, minutes, 0, 0);
    
    const endDate = new Date(startDate.getTime() + this.duration * 60000);
    this.endTime = `${endDate.getHours().toString().padStart(2, '0')}:${endDate.getMinutes().toString().padStart(2, '0')}`;
  }
  next();
});

// Indexes for better query performance
appointmentSchema.index({ practitionerId: 1, date: 1 });
appointmentSchema.index({ patientId: 1, date: 1 });

export default mongoose.model<IAppointment>('Appointment', appointmentSchema);