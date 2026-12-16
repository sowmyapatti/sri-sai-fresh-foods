import app from './app';
import { env } from './config/env';
import { initDb } from './config/initDb';

async function start() {
  await initDb();
  app.listen(env.port, () => {
    console.log(`Sri Sai Fresh Foods backend running on http://localhost:${env.port}`);
  });
}

start();
