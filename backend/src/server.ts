import dotenv from 'dotenv';
import { createApp } from './app';

dotenv.config();

const PORT = Number(process.env.PORT) || 5001;
const app = createApp();

app.listen(PORT, () => {
  console.log(`Backend API Server running on port ${PORT}`);
});
