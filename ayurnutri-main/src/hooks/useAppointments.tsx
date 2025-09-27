import { createContext, useContext, useState, ReactNode } from 'react';
import { Appointment, appointmentService } from '@/services/appointmentService';
import { useToast } from '@/hooks/use-toast';

interface AppointmentsContextType {
  appointments: Appointment[];
  loading: boolean;
  loadAppointments: () => Promise<void>;
  loadAppointmentsByDate: (startDate: string, endDate: string) => Promise<void>;
  createAppointment: (appointmentData: Omit<Appointment, '_id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateAppointment: (id: string, appointmentData: Partial<Appointment>) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  getAvailableSlots: (date: string) => Promise<string[]>;
}

const AppointmentsContext = createContext<AppointmentsContextType | undefined>(undefined);

export const AppointmentsProvider = ({ children }: { children: ReactNode }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const response = await appointmentService.getAppointments();
      setAppointments(response.data.appointments);
    } catch (error: any) {
      toast({
        title: "Error loading appointments",
        description: error.response?.data?.message || "Failed to fetch appointments",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadAppointmentsByDate = async (startDate: string, endDate: string) => {
    try {
      setLoading(true);
      const response = await appointmentService.getAppointmentsByDate(startDate, endDate);
      setAppointments(response.data.appointments);
    } catch (error: any) {
      toast({
        title: "Error loading appointments",
        description: error.response?.data?.message || "Failed to fetch appointments",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createAppointment = async (appointmentData: Omit<Appointment, '_id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const response = await appointmentService.createAppointment(appointmentData);
      setAppointments(prev => [response.data.appointment, ...prev]);
      toast({
        title: "Appointment scheduled",
        description: "Appointment has been created successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error creating appointment",
        description: error.response?.data?.message || "Failed to create appointment",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateAppointment = async (id: string, appointmentData: Partial<Appointment>) => {
    try {
      const response = await appointmentService.updateAppointment(id, appointmentData);
      setAppointments(prev => prev.map(appointment => 
        appointment._id === id ? response.data.appointment : appointment
      ));
      toast({
        title: "Appointment updated",
        description: "Appointment has been updated successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error updating appointment",
        description: error.response?.data?.message || "Failed to update appointment",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteAppointment = async (id: string) => {
    try {
      await appointmentService.deleteAppointment(id);
      setAppointments(prev => prev.filter(appointment => appointment._id !== id));
      toast({
        title: "Appointment deleted",
        description: "Appointment has been cancelled successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error deleting appointment",
        description: error.response?.data?.message || "Failed to delete appointment",
        variant: "destructive",
      });
      throw error;
    }
  };

 const getAvailableSlots = async (date: string): Promise<string[]> => {
  try {
    const response = await appointmentService.getAvailableSlots(date);
    // Fix: The service returns the direct data structure { slots: string[] }
    return response.slots || []; // Add fallback to empty array
  } catch (error: any) {
    toast({
      title: "Error fetching available slots",
      description: error.response?.data?.message || "Failed to load available time slots",
      variant: "destructive",
    });
    return []; // Return empty array on error
  }
};

  return (
    <AppointmentsContext.Provider value={{
      appointments,
      loading,
      loadAppointments,
      loadAppointmentsByDate,
      createAppointment,
      updateAppointment,
      deleteAppointment,
      getAvailableSlots,
    }}>
      {children}
    </AppointmentsContext.Provider>
  );
};

export const useAppointments = () => {
  const context = useContext(AppointmentsContext);
  if (context === undefined) {
    throw new Error('useAppointments must be used within an AppointmentsProvider');
  }
  return context;
};