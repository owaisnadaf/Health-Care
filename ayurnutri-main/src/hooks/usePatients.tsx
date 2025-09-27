import { createContext, useContext, useState, ReactNode } from 'react';
import { Patient, patientService } from '@/services/patientService';
import { useToast } from '@/hooks/use-toast';

interface PatientsContextType {
  patients: Patient[];
  loading: boolean;
  loadPatients: () => Promise<void>;
  createPatient: (patientData: Omit<Patient, '_id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updatePatient: (id: string, patientData: Partial<Patient>) => Promise<void>;
  deletePatient: (id: string) => Promise<void>;
}

const PatientsContext = createContext<PatientsContextType | undefined>(undefined);

export const PatientsProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const loadPatients = async () => {
    try {
      setLoading(true);
      const response = await patientService.getPatients();
      setPatients(response.data.patients);
    } catch (error: any) {
      toast({
        title: "Error loading patients",
        description: error.response?.data?.message || "Failed to fetch patients",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createPatient = async (patientData: Omit<Patient, '_id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const response = await patientService.createPatient(patientData);
      setPatients(prev => [response.data.patient, ...prev]);
      toast({
        title: "Patient created",
        description: `${patientData.name} has been added successfully`,
      });
    } catch (error: any) {
      toast({
        title: "Error creating patient",
        description: error.response?.data?.message || "Failed to create patient",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updatePatient = async (id: string, patientData: Partial<Patient>) => {
    try {
      const response = await patientService.updatePatient(id, patientData);
      setPatients(prev => prev.map(patient => 
        patient._id === id ? response.data.patient : patient
      ));
      toast({
        title: "Patient updated",
        description: "Patient information has been updated",
      });
    } catch (error: any) {
      toast({
        title: "Error updating patient",
        description: error.response?.data?.message || "Failed to update patient",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deletePatient = async (id: string) => {
    try {
      await patientService.deletePatient(id);
      setPatients(prev => prev.filter(patient => patient._id !== id));
      toast({
        title: "Patient deleted",
        description: "Patient has been removed successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error deleting patient",
        description: error.response?.data?.message || "Failed to delete patient",
        variant: "destructive",
      });
      throw error;
    }
  };

  return (
    <PatientsContext.Provider value={{
      patients,
      loading,
      loadPatients,
      createPatient,
      updatePatient,
      deletePatient,
    }}>
      {children}
    </PatientsContext.Provider>
  );
};

export const usePatients = () => {
  const context = useContext(PatientsContext);
  if (context === undefined) {
    throw new Error('usePatients must be used within a PatientsProvider');
  }
  return context;
};