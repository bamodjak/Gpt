import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.BACKEND_PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'City Doctors Backend API',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/version', (_req: Request, res: Response) => {
  res.json({
    version: '1.0.0',
    name: '@city-doctors/backend',
  });
});

app.listen(port, () => {
  console.log(`[Backend] Server is running at http://localhost:${port}`);
});
