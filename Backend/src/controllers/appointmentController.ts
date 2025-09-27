import { Request, Response } from 'express';
import Appointment, { IAppointment } from '../models/Appointment';
import { Types } from 'mongoose';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
  };
}

// Get all appointments for current practitioner
export const getAppointments = async (req: AuthRequest, res: Response) => {
  try {
    const appointments = await Appointment.find({ practitionerId: req.user?.id })
      .sort({ date: 1, startTime: 1 })
      .populate('patientId', 'name email contact primaryDosha');

    res.json({
      status: 'success',
      results: appointments.length,
      data: {
        appointments
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching appointments'
    });
  }
};

// Get appointments by date range
export const getAppointmentsByDate = async (req: AuthRequest, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({
        status: 'error',
        message: 'Start date and end date are required'
      });
    }

    const appointments = await Appointment.find({
      practitionerId: req.user?.id,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1, startTime: 1 });

    res.json({
      status: 'success',
      results: appointments.length,
      data: {
        appointments
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching appointments by date range'
    });
  }
};

// Get single appointment
export const getAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid appointment ID'
      });
    }

    const appointment = await Appointment.findOne({
      _id: id,
      practitionerId: req.user?.id
    }).populate('patientId', 'name email contact primaryDosha');

    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }

    res.json({
      status: 'success',
      data: {
        appointment
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching appointment'
    });
  }
};

// Create new appointment
export const createAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const appointmentData: Partial<IAppointment> = {
      ...req.body,
      practitionerId: new Types.ObjectId(req.user?.id)
    };

    const appointment = await Appointment.create(appointmentData);
    await appointment.populate('patientId', 'name email contact primaryDosha');

    res.status(201).json({
      status: 'success',
      data: {
        appointment
      }
    });
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err: any) => err.message);
      return res.status(400).json({
        status: 'error',
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Error creating appointment'
    });
  }
};

// Update appointment
export const updateAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid appointment ID'
      });
    }

    const appointment = await Appointment.findOneAndUpdate(
      { _id: id, practitionerId: req.user?.id },
      req.body,
      { new: true, runValidators: true }
    ).populate('patientId', 'name email contact primaryDosha');

    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }

    res.json({
      status: 'success',
      data: {
        appointment
      }
    });
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err: any) => err.message);
      return res.status(400).json({
        status: 'error',
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Error updating appointment'
    });
  }
};

// Delete appointment
export const deleteAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid appointment ID'
      });
    }

    const appointment = await Appointment.findOneAndDelete({
      _id: id,
      practitionerId: req.user?.id
    });

    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error deleting appointment'
    });
  }
};

// Get available time slots for a date
export const getAvailableSlots = async (req: AuthRequest, res: Response) => {
  try {
    const { date } = req.query;

    if (!date || typeof date !== 'string') {
      return res.status(400).json({
        status: 'error',
        message: 'Date is required'
      });
    }

    // Get existing appointments for the date
    const existingAppointments = await Appointment.find({
      practitionerId: req.user?.id,
      date: date
    }).select('startTime endTime duration');

    // Generate available slots (every 30 minutes from 9 AM to 5 PM)
    const availableSlots = generateTimeSlots(existingAppointments);
    
    res.json({
      status: 'success',
      data: {
        slots: availableSlots
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching available slots'
    });
  }
};

// Helper function to generate available time slots
function generateTimeSlots(existingAppointments: any[]): string[] {
  const slots: string[] = [];
  const startHour = 9; // 9 AM
  const endHour = 17; // 5 PM
  
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      
      // Check if slot is available (not conflicting with existing appointments)
      const isAvailable = !existingAppointments.some(apt => {
        return timeString >= apt.startTime && timeString < apt.endTime;
      });
      
      if (isAvailable) {
        slots.push(timeString);
      }
    }
  }
  
  return slots;
}