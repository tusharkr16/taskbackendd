import { Request, Response } from 'express';
import { SessionNote } from '../models/SessionNote.model';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createNote = async (req: AuthRequest, res: Response) => {
  const note = await SessionNote.create({ ...req.body, author: req.user!.id });
  res.status(201).json(note);
};

export const getNotesForStudent = async (req: Request, res: Response) => {
  const studentId = req.params.studentId;
  const notes = await SessionNote.find({ student: studentId }).populate('author', 'name email').exec();
  res.json(notes);
};
