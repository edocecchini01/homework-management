// imports
import express from 'express';
import morgan from 'morgan';
import homeworkRouter from './routes/homework-route.mjs';
import userRouter from './routes/user-route.mjs';

// init express
const app = new express();
const port = 3001;

// middleware
app.use(express.json());
app.use(morgan('dev'));

// routes
app.use('/api', homeworkRouter);
app.use('/api', userRouter);

// activate the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

export { express };