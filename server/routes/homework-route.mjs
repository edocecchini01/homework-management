import express, { response } from 'express';
import {check, validationResult} from 'express-validator';
import { checkPairsInGroup } from "../dao/user-dao.mjs";
import { createHomework, getHomeworkById, gradeHomework, listOpenHomeworksOfAStudent, answerHomework, listHomeworks, listReadyHomeworks } from "../dao/homework-dao.mjs";
import { isStudent, isTeacher, isLoggedIn } from '../middleware/auth.mjs';

const router = express.Router();

// POST /api/homeworks
router.post('/homeworks',
  isTeacher, 
  [
  check('question').notEmpty(),
  check('studentsIds').isArray({min: 2, max: 6}).withMessage('A group must include between 2 and 6 students'),
], async (req, res) => {
  const errors = validationResult(req);

  const teacherId = req.user?.id;
  const { question, studentsIds } = req.body;

  const valid = await checkPairsInGroup(studentsIds,teacherId);
  if (!errors.isEmpty()) {
    return res.status(422).json({errors: errors.array()});
  }

  if(!valid.isValid){
    return res.status(422).json({error: valid.error});
  }

  const homeworkToCreate = {question, teacherId: teacherId};
  try {
    await createHomework(homeworkToCreate,studentsIds);
    res.status(201).end();
  } catch {
    res.status(503).json({'error': 'Impossible to create the homework'});
  }
});

// GET /api/homeworks
router.get('/homeworks', isTeacher, async (req, res) => {
  try {
    const teacherId = req.user?.id;
    const homeworks = await listHomeworks(teacherId);
    const hWithoutTeacher = homeworks.map(({ teacherId, ...rest }) => rest);
    console.log(hWithoutTeacher);
    res.json(hWithoutTeacher);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/homeworks/ready DA AGGIUNGERE NEL README
router.get('/homeworks/ready', isTeacher, async (req, res) => {
  try {
    const teacherId = req.user?.id;
    const homeworks = await listReadyHomeworks(teacherId);
    const hWithoutTeacher = homeworks.map(({ teacherId, ...rest }) => rest);
    res.json(hWithoutTeacher);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/homeworks/<id> MODIFCA NEL README
router.get('/homeworks/:id', isLoggedIn, async (req, res) => {
  try {
    const homework = await getHomeworkById(req.params.id);
    if(homework.error) {
      res.status(404).json(homework);
    } else {
      res.json(homework);
    }
  }
  catch {
    res.status(500).end();
  }
});

// PATCH /api/homeworks/<id>/score
router.patch('/homeworks/:id/score', isTeacher,
  [
  check('score').notEmpty(),
  check('score').isInt({min: 0, max: 30}).withMessage('Score must be between 0 and 30'),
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
      return res.status(400).json({ error: 'Homework has no answer' }) 
    }

    res.status(204).end();
  } catch {
    res.status(503).json({error: 'Impossible to create the homework'});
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
  check('answer').notEmpty(),
  check('answer').isString().withMessage('Answer must be a string'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({errors: errors.array()});
  }

  const homeworkId = req.params.id;
  const { answer } = req.body;

  try {
    const result = await answerHomework(homeworkId,answer);
    if (result.status === 'not_found'){
      return res.status(404).json({ error: 'Homework not found' });
    }
    if (result.status === 'not_open'){
      return res.status(400).json({ error: 'Homework is close' });
    }

    res.status(204).end();
  } catch {
    res.status(503).json({error: 'Impossible to create the homework'});
  }
});

export default router;