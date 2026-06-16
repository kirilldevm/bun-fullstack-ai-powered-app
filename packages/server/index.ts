import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import openai from 'openai';
import router from './routes.ts';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', router);
const PORT = process.env.PORT || 3000;

app.use('/api', router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
