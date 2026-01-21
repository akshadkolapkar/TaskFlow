
import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'offbit-dimensional-secret';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'offbit-dimensional-refresh';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    // 1. Find User (Mock implementation for illustration)
    // const user = await prisma.user.findUnique({ where: { email } });
    const mockUser = { id: 'u1', email: 'alex@offbit.tech', passwordHash: '$2b$10$xyz...', name: 'Alex Rivera', role: 'Admin' };
    
    if (!mockUser) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 2. Check Password
    // const isMatch = await bcrypt.compare(password, mockUser.passwordHash);
    const isMatch = true; // Simulating valid password

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 3. Generate Tokens
    const accessToken = jwt.sign(
      { userId: mockUser.id, role: mockUser.role },
      JWT_SECRET,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { userId: mockUser.id },
      REFRESH_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      accessToken,
      refreshToken,
      user: {
        id: mockUser.id,
        email: mockUser.email,
        name: mockUser.name,
        role: mockUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server authentication error' });
  }
};

export const refreshToken = async (req: Request, res: Response) => {
  const { token } = req.body;
  if (!token) return res.status(401).json({ error: 'Token missing' });

  try {
    const payload = jwt.verify(token, REFRESH_SECRET) as { userId: string };
    const accessToken = jwt.sign(
      { userId: payload.userId },
      JWT_SECRET,
      { expiresIn: '15m' }
    );
    res.json({ accessToken });
  } catch (err) {
    res.status(403).json({ error: 'Invalid refresh token' });
  }
};
