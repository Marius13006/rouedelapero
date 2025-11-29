import { createServer } from 'vite';
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  
  const vite = await createServer({
    root: resolve(__dirname, 'client'),
    server: { 
      middlewareMode: true,
      watch: {
        usePolling: true,
        interval: 100
      }
    },
    appType: 'spa',
    resolve: {
      alias: {
        "@": resolve(__dirname, "client/src"),
        "@shared": resolve(__dirname, "shared"),
        "@assets": resolve(__dirname, "attached_assets")
      }
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'wouter', '@tanstack/react-query']
    }
  });

  app.use(vite.middlewares);
  
  const port = process.env.PORT || 3003;
  app.listen(port, () => {
    console.log(`Dev server running at http://localhost:${port}`);
  });
}

startServer();