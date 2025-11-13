import dotenv from 'dotenv';
import app from './app.js';
import { connectMongo } from './lib/mongo.js';

dotenv.config();

const PORT = Number.parseInt(process.env.PORT ?? '5000', 10);

async function bootstrap() {
  try {
    await connectMongo();
    app.listen(PORT, () => {
      console.log(`Server ready on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();