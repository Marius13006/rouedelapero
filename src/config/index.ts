export interface AppConfig {
  // Configuration de la base de données
  database: {
    url: string;
    maxConnections: number;
    idleTimeout: number;
  };
  
  // Configuration du cache Redis
  redis: {
    url: string;
    ttl: number;
  };
  
  // Configuration du serveur
  server: {
    port: number;
    host: string;
    cors: {
      origin: string[];
      credentials: boolean;
    };
  };
  
  // Configuration de la sécurité
  security: {
    sessionSecret: string;
    passwordSalt: string;
    tokenExpiration: number;
  };
  
  // Configuration des services externes
  services: {
    stripeKey: string | null;
    sentryDsn: string | null;
  };
}

const config: AppConfig = {
  database: {
    url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/drinkwheel',
    maxConnections: parseInt(process.env.DB_MAX_CONNECTIONS || '10', 10),
    idleTimeout: parseInt(process.env.DB_IDLE_TIMEOUT || '30000', 10),
  },
  
  redis: {
    url: process.env.REDIS_URL || 'redis://localhost:6379',
    ttl: parseInt(process.env.REDIS_TTL || '3600', 10),
  },
  
  server: {
    port: parseInt(process.env.PORT || '3000', 10),
    host: process.env.HOST || '127.0.0.1',
    cors: {
      origin: (process.env.CORS_ORIGINS || 'http://localhost:3000').split(','),
      credentials: true,
    },
  },
  
  security: {
    sessionSecret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
    passwordSalt: process.env.PASSWORD_SALT || 'your-salt-change-in-production',
    tokenExpiration: parseInt(process.env.TOKEN_EXPIRATION || '86400', 10),
  },
  
  services: {
    stripeKey: process.env.STRIPE_KEY || null,
    sentryDsn: process.env.SENTRY_DSN || null,
  },
};

export default config;