import express from 'express';
import { createUser } from '../dao/user-dao.mjs';

const router = express.Router();

router.post('/dev-create-user', async (req, res) => {
  const secret = req.query.secret;
  if (secret !== 'creeeeeeate') {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const { name, surname, email, password, role } = req.body;
  try {
    const id = await createUser(name, surname, email, password, role);
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ error: 'User creation failed', details: err.message });
  }
});

export default router;