import { Router } from 'express';
import * as ctrl from '../controllers/note.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import Joi from 'joi';
import { validate } from '../middlewares/validate.middleware';

const router = Router();

const noteSchema = Joi.object({
  body: Joi.object({
    student: Joi.string().required(),
    content: Joi.string().min(1).required(),
    sessionDate: Joi.date().required(),
    tags: Joi.array().items(Joi.string()).optional()
  })
});

router.post('/', requireAuth, validate(noteSchema), ctrl.createNote);
router.get('/student/:studentId', requireAuth, ctrl.getNotesForStudent);

export default router;
