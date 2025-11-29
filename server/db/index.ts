import { drizzle } from 'drizzle-orm/neon-serverless';
import * as schema from './schema';

// Configuration de la connexion à la base de données
// Pass the connection string directly to drizzle (neon serverless client is optional)
export const db = drizzle(process.env.DATABASE_URL!, { schema });

// Type helper pour les transactions
export type Transaction = typeof db;