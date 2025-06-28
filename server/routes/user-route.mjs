import express, { response } from 'express';
import {check, validationResult} from 'express-validator';
import { listStudents, getStudentsStats, getCloseHomeworkStatsOfStudent } from '../dao/user-dao.mjs';
import { isStudent, isTeacher } from '../middleware/auth.mjs';

const router = express.Router();

// GET /api/students
router.get('/students', isTeacher, async (req, res) => {
  try {
    const students = await listStudents();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/students/stats
router.get('/students/stats', isTeacher, async (req, res) => {
  try {
    const teacherId = req.user?.id;
    const stats = await getStudentsStats(teacherId);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/students/<id>/homeworks/stats
router.get('/students/:id/homeworks/stats', isStudent, async (req, res) => {
  try {
    const cHomeworkStats = await getCloseHomeworkStatsOfStudent(req.params.id);
    if (cHomeworkStats.error) {
      return res.status(404).json(cHomeworkStats);
    }
    res.json(cHomeworkStats);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


export default router;