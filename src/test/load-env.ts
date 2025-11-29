import { config } from 'dotenv';
import { resolve } from 'path';

// Charger les variables d'environnement depuis .env.test
config({
  path: resolve(process.cwd(), '.env.test'),
});