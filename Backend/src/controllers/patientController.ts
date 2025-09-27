import { Response } from 'express';
import { Patient } from '../models/Patient';
import { AuthRequest } from '../middleware/authMiddleware';

// Create a new patient
export const createPatient = async (req: AuthRequest, res: Response) => {
  try {
    // Add the logged-in user's ID to the patient data
    const patientData = {
      ...req.body,
      createdBy: req.user!._id
    };

    const patient = await Patient.create(patientData);
    
    res.status(201).json({
      status: 'success',
      data: { patient }
    });
  } catch (error: any) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Get all patients for the logged-in user
export const getPatients = async (req: AuthRequest, res: Response) => {
  try {
    const patients = await Patient.find({ createdBy: req.user!._id })
      .sort({ createdAt: -1 }); // Newest first
    
    res.status(200).json({
      status: 'success',
      results: patients.length,
      data: { patients }
    });
  } catch (error: any) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Get a specific patient
export const getPatient = async (req: AuthRequest, res: Response) => {
  try {
    const patient = await Patient.findOne({
      _id: req.params.id,
      createdBy: req.user!._id
    });

    if (!patient) {
      return res.status(404).json({
        status: 'fail',
        message: 'Patient not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { patient }
    });
  } catch (error: any) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Update a patient
export const updatePatient = async (req: AuthRequest, res: Response) => {
  try {
    const patient = await Patient.findOneAndUpdate(
      {
        _id: req.params.id,
        createdBy: req.user!._id
      },
      req.body,
      {
        new: true, // Return the updated document
        runValidators: true // Run model validations on update
      }
    );

    if (!patient) {
      return res.status(404).json({
        status: 'fail',
        message: 'Patient not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { patient }
    });
  } catch (error: any) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Delete a patient
export const deletePatient = async (req: AuthRequest, res: Response) => {
  try {
    const patient = await Patient.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user!._id
    });

    if (!patient) {
      return res.status(404).json({
        status: 'fail',
        message: 'Patient not found'
      });
    }

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error: any) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};