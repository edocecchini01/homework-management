import express, { response } from 'express';
import {check, validationResult} from 'express-validator';
import { checkPairsInGroup } from "../dao/user-dao.mjs";
import { createHomework, getHomeworkById, gradeHomework, listOpenHomeworksOfAStudent, answerHomework, listHomeworks } from "../dao/homework-dao.mjs";
import { isStudent, isTeacher, isLoggedIn } from '../middleware/auth.mjs';

const router = express.Router();

// GET /api/homeworks or GET /api/homeworks?filter=ready
router.get('/homeworks', isTeacher, async (req, res) => {
  try {
    const teacherId = req.user?.id;
    const filter = req.query.filter;
    
    const homeworks = await listHomeworks(teacherId, filter);
    res.json(homeworks);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/homeworks
router.post('/homeworks',
  isTeacher, 
  [
  check('question')
      .trim()
      .notEmpty().withMessage('Question can not be empty or just spaces'),
  check('studentsIds').isArray({min: 2, max: 6}).withMessage('A group must include between 2 and 6 students'),
], async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(422).json({errors: errors.array()});
  }

  const teacherId = req.user?.id;
  const { question, studentsIds } = req.body;

  const valid = await checkPairsInGroup(studentsIds,teacherId);
  
  if(!valid.isValid){
    return res.status(422).json({error: valid.error});
  }

  const homeworkToCreate = {question, teacherId: teacherId};
  try {
    await createHomework(homeworkToCreate,studentsIds);
    res.status(201).end();
  } catch {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/homeworks/<id>
router.get('/homeworks/:id', isLoggedIn, async (req, res) => {
  try {
    const homework = await getHomeworkById(req.params.id);
    if(homework.error) {
      return res.status(404).json(homework);
    }

    if (req.user.role === 'teacher') {
      if (homework.teacherId !== req.user.id) {
        return res.status(403).json({ error: 'Forbidden: You can not view other teacher homework' });
      }
    } 
    else if (req.user.role === 'student') {
      const isInGroup = homework.group.some(student => student.id === req.user.id);
      if (!isInGroup) {
        return res.status(403).json({ error: 'Forbidden: You can only view homeworks assigned to you' });
      }
    }

    const { teacherId, ...homeworkResponse } = homework;
    res.json(homeworkResponse);
  }
  catch {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PATCH /api/homeworks/<id>/score
router.patch('/homeworks/:id/score', isTeacher,
  [
  check('score').notEmpty().withMessage('Score can not be empty')
  .isInt({ min: 0, max: 30 }).withMessage('Score must be between 0 and 30'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({errors: errors.array()});
  }

  const teacherId = req.user?.id;
  const homeworkId = req.params.id;
  const { score } = req.body;

  try {
    const result = await gradeHomework(homeworkId,score,teacherId);
    if (result.status === 'not_found'){
      return res.status(404).json({ error: 'Correct homework not found' });
    }
    if (result.status === 'not_open'){
      return res.status(400).json({ error: 'Homework is close' });
    }
    if (result.status === 'no_answer'){
      return res.status(400).json({ error: 'No answer provided' }) 
    }

    res.status(204).end();
  } catch {
    res.status(500).json({error: 'Internal Server Error'});
  }
});

// GET /api/students/<id>/homeworks
router.get('/students/:id/homeworks', isStudent, async (req, res) => {
  try {
    const homeworks = await listOpenHomeworksOfAStudent(req.params.id);
    if (homeworks.error) {
      return res.status(404).json(homeworks);
    }
    res.json(homeworks);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PATCH /api/homeworks/<id>/answer
router.patch('/homeworks/:id/answer', isStudent,
  [
  check('answer')
    .trim()
    .notEmpty().withMessage('Answer can not be empty or only spaces')
    .isString().withMessage('Answer must be a string'),
  ], async (req, res) => {
  const errors = validationResult(req);
  console.log(errors);
  if (!errors.isEmpty()) {
    return res.status(422).json({errors: errors.array()});
  }

  const studentId = req.user?.id;
  const homeworkId = req.params.id;
  const { answer } = req.body;

  try {
    const result = await answerHomework(homeworkId,answer,studentId);
    if (result.status === 'not_found'){
      return res.status(404).json({ error: 'Homework not found for this student' });
    }
    if (result.status === 'not_open'){
      return res.status(400).json({ error: 'Homework is close' });
    }

    res.status(204).end();
  } catch {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;