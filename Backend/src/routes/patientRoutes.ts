import { Router } from 'express';
import { 
  createPatient, 
  getPatients, 
  getPatient, 
  updatePatient, 
  deletePatient 
} from '../controllers/patientController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

// Apply protect middleware to ALL patient routes
// User must be authenticated to access any patient endpoints
router.use(protect);

// POST /api/patients - Create a new patient
router.post('/', createPatient);

// GET /api/patients - Get all patients for the logged-in user
router.get('/', getPatients);

// GET /api/patients/:id - Get a specific patient
router.get('/:id', getPatient);

// PUT /api/patients/:id - Update a patient
router.put('/:id', updatePatient);

// DELETE /api/patients/:id - Delete a patient
router.delete('/:id', deletePatient);

export default router;