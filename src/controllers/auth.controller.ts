import { Request, Response } from 'express';
import { User } from '../models/User.model';
import { signJwt } from '../services/jwt.services';

export const register = async (req: Request, res: Response) => {
  const { email, password, name, role } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: 'Email already registered' });
  const user = await User.create({ email, password, name, role });
  const token = signJwt({ id: user._id, role: user.role, email: user.email });
  res.status(201).json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const match = await user.comparePassword(password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });
  const token = signJwt({ id: user._id, role: user.role, email: user.email });
  res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
};
