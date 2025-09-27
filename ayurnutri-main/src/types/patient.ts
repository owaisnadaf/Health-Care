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

export type CreatePatientData = Omit<Patient, '_id' | 'createdAt' | 'updatedAt'>;
export type UpdatePatientData = Partial<CreatePatientData>;