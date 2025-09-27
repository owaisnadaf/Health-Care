// 1. IMPORT EVERYTHING WE NEED
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// 2. CREATE OUR EXPRESS APPLICATION
const app = express();

// 3. DEFINE THE PORT OUR SERVER WILL RUN ON
const PORT = process.env.PORT || 5000;

// 4. APPLY MIDDLEWARE
app.use(cors());
app.use(express.json()); // This allows us to parse JSON request bodies

// 5. CONNECT TO MONGODB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ayurnutri-db';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
  });

// 6. IMPORT ROUTES
import authRoutes from './routes/authRoutes';
import patientRoutes from './routes/patientRoutes';
import appointmentRoutes from './routes/appointmentRoutes';

// 7. USE ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);

// 8. DEFINE A SIMPLE TEST ROUTE
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Hello from the Express + TypeScript Server! 🚀',
    services: {
      auth: '✅ Active',
      patients: '✅ Active', 
      appointments: '✅ Active'
    }
  });
});

// 9. REMOVE THE PROBLEMATIC 404 HANDLER TEMPORARILY
// Just use basic Express 404 handling for now

// 10. BASIC ERROR HANDLING (Keep this simple)
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server Error:', error);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error'
  });
});

// 11. START THE SERVER
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`👥 Patients API: http://localhost:${PORT}/api/patients`);
  console.log(`📅 Appointments API: http://localhost:${PORT}/api/appointments`);
});

export default app;