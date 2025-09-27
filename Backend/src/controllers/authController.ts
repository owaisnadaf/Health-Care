import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

// Helper function to create JWT token
const signToken = (id: string): string => {
  const secret = process.env.JWT_SECRET || 'fallback_secret';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  
  return jwt.sign({ id }, secret, { expiresIn } as jwt.SignOptions);
};

// SIGNUP CONTROLLER
export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    // 1. Check if all fields are provided
    if (!name || !email || !password) {
      res.status(400).json({
        status: 'fail',
        message: 'Please provide name, email, and password'
      });
      return;
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(409).json({
        status: 'fail',
        message: 'User with this email already exists'
      });
      return;
    }

    // 3. Create new user
    const newUser: IUser = await User.create({
      name,
      email,
      password
    });

    // 4. Remove password from output
    (newUser as any).password = undefined;

    // 5. Generate JWT token - Fix the type issue
    const token = signToken((newUser._id as any).toString());

    // 6. Send response with token
    res.status(201).json({
      status: 'success',
      token,
      data: {
        user: newUser
      }
    });

  } catch (error: any) {
    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      res.status(409).json({
        status: 'fail',
        message: 'User with this email already exists'
      });
      return;
    }
    
    res.status(500).json({
      status: 'error',
      message: 'Error creating user',
      error: error.message
    });
  }
};

// LOGIN CONTROLLER
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // 1. Check if email and password exist
    if (!email || !password) {
      res.status(400).json({
        status: 'fail',
        message: 'Please provide email and password'
      });
      return;
    }

    // 2. Check if user exists && password is correct
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || !(await (user as any).comparePassword(password))) {
      res.status(401).json({
        status: 'fail',
        message: 'Incorrect email or password'
      });
      return;
    }

    // 3. Remove password from output
    (user as any).password = undefined;

    // 4. Generate JWT token - Fix the type issue
    const token = signToken((user._id as any).toString());

    // 5. Send response with token
    res.status(200).json({
      status: 'success',
      token,
      data: {
        user
      }
    });

  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Error logging in',
      error: error.message
    });
  }
};