import { createServer } from 'vite';
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import cors from 'cors';
import fs from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const clientRoot = resolve(__dirname, 'client');

async function startServer() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Serve index.html
  app.get('/', (req, res) => {
    res.sendFile(resolve(clientRoot, 'index.html'));
  });

  const vite = await createServer({
    configFile: resolve(__dirname, 'vite.config.ts'),
    server: {
      middlewareMode: true,
      watch: {
        usePolling: true,
        interval: 100
      }
    },
    appType: 'custom'
  });

  app.use(vite.middlewares);

  const port = process.env.PORT || 3000;
  const server = app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });

  server.on('error', (err) => {
    console.error('Server error:', err);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});