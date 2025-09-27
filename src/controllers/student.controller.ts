import { Request, Response } from 'express';
import { Student } from '../models/Student.model';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createStudent = async (req: AuthRequest, res: Response) => {
  const payload = req.body;
  const created = await Student.create({ ...payload, createdBy: req.user!.id });
  res.status(201).json(created);
};

export const getStudents = async (req: Request, res: Response) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Number(req.query.limit) || 10);
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Student.find().skip(skip).limit(limit).lean().exec(),
    Student.countDocuments()
  ]);
  res.json({ items, page, limit, total });
};

export const getStudent = async (req: Request, res: Response) => {
  const student = await Student.findById(req.params.id).exec();
  if (!student) return res.status(404).json({ message: 'Not found' });
  res.json(student);
};

export const updateStudent = async (req: AuthRequest, res: Response) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Not found' });
  if (String(student.createdBy) !== req.user!.id && req.user!.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  Object.assign(student, req.body);
  await student.save();
  res.json(student);
};

export const deleteStudent = async (req: AuthRequest, res: Response) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Not found' });
  if (String(student.createdBy) !== req.user!.id && req.user!.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  await student.deleteOne();
  res.status(204).send();
};
