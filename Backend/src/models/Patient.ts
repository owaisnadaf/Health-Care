import { Document, Schema, model, Types } from 'mongoose';

export interface IPatient extends Document {
  _id: Types.ObjectId;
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
  createdAt: Date;
  updatedAt: Date;
  createdBy: Types.ObjectId; // Reference to User who created this patient
}

const patientSchema = new Schema<IPatient>({
  name: {
    type: String,
    required: [true, 'Patient name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [0, 'Age cannot be negative'],
    max: [120, 'Age cannot exceed 120']
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['male', 'female', 'other']
  },
  contact: {
    type: String,
    required: [true, 'Contact number is required'],
    match: [/^[0-9+\-\s()]{10,15}$/, 'Please enter a valid contact number']
  },
  email: {
    type: String,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address']
  },
  address: {
    type: String,
    maxlength: [500, 'Address cannot exceed 500 characters']
  },
  primaryDosha: {
    type: String,
    required: [true, 'Primary dosha is required'],
    enum: ['Vata', 'Pitta', 'Kapha', 'Tridoshic']
  },
  secondaryDosha: {
    type: String,
    enum: ['Vata', 'Pitta', 'Kapha']
  },
  healthConcerns: [{
    type: String,
    trim: true
  }],
  allergies: [{
    type: String,
    trim: true
  }],
  medications: [{
    type: String,
    trim: true
  }],
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

export const Patient = model<IPatient>('Patient', patientSchema);