import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import openai from 'openai';

const openaiClient = new openai({
  apiKey: process.env.OPENAI_API_KEY,
});

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from the server!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
