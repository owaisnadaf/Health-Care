import express from 'express';
import {
  getAppointments,
  getAppointmentsByDate,
  getAppointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  getAvailableSlots
} from '../controllers/appointmentController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// Apply auth middleware to all routes
router.use(protect);

// GET /api/appointments - Get all appointments for current practitioner
router.get('/', getAppointments);

// GET /api/appointments/range - Get appointments by date range
router.get('/range', getAppointmentsByDate);

// GET /api/appointments/available-slots - Get available time slots for a date
router.get('/available-slots', getAvailableSlots);

// GET /api/appointments/:id - Get single appointment
router.get('/:id', getAppointment);

// POST /api/appointments - Create new appointment
router.post('/', createAppointment);

// PUT /api/appointments/:id - Update appointment
router.put('/:id', updateAppointment);

// DELETE /api/appointments/:id - Delete appointment
router.delete('/:id', deleteAppointment);

export default router;