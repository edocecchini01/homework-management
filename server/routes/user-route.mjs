import express, { response } from 'express';
import {check, validationResult} from 'express-validator';
import { listStudents, getStudentsStats, getCloseHomeworkStatsOfStudent } from '../dao/user-dao.mjs';

const router = express.Router();

// GET /api/students
router.get('/students', async (req, res) => {
  try {
    const students = await listStudents();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/students/stats
router.get('/students/stats', async (req, res) => {
  try {
    const stats = await getStudentsStats(3); //FAKE TEACHER
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/students/<id>/homeworks/stats
router.get('/students/:id/homeworks/stats', async (req, res) => {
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