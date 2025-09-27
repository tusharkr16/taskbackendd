import { Router } from 'express';
import * as ctrl from '../controllers/student.controller';
import { requireAuth, permit } from '../middlewares/auth.middleware';
import Joi from 'joi';
import { validate } from '../middlewares/validate.middleware';

const router = Router();

const studentSchema = Joi.object({
  body: Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().optional(),
    dob: Joi.date().optional(),
    grade: Joi.string().optional(),
    notes: Joi.string().optional()
  })
});

router.post('/', requireAuth, permit('educator','admin'), validate(studentSchema), ctrl.createStudent);
router.get('/data', requireAuth, ctrl.getStudents);
router.get('/:id', requireAuth, ctrl.getStudent);
router.put('/:id', requireAuth, permit('educator','admin'), validate(studentSchema), ctrl.updateStudent);
router.delete('/:id', requireAuth, permit('admin'), ctrl.deleteStudent);

export default router;
