import { app } from "../index.mjs";

// POST /api/homeworks (poi va inserito l'id del teacher che chiama la route)
app.post('/api/homeworks', [
  check('question').notEmpty(),
  check('studentsIds').isArray({min: 2, max: 6}).withMessage('Invalid number of students'),
  //voglio verificare che 
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({errors: errors.array()});
  }

  const answerToUpdate = req.body;
  answerToUpdate.id = req.params.id;

  if(answerToUpdate.email !== req.user.username){
    return res.status(401).json({error: 'You can\'t change the author of your question'});
  }

  try {
    await updateAnswer(answerToUpdate);
    res.status(200).end();
  } catch {
    res.status(503).json({'error': `Impossible to update answer #${req.params.id}.`});
  }
});