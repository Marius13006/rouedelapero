import { QueryClient } from '@tanstack/react-query';
import { z } from 'zod';

// Schéma de validation des erreurs
const ErrorSchema = z.object({
  message: z.string(),
  code: z.string().optional(),
  status: z.number().optional(),
});

type AppError = z.infer<typeof ErrorSchema>;

// Configuration sécurisée de React Query
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      retry: (failureCount, error) => {
        // Ne pas réessayer pour les erreurs 4xx
        if ((error as any)?.status >= 400 && (error as any)?.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      // Validation des erreurs
      onError: (error) => {
        try {
          ErrorSchema.parse(error);
        } catch (e) {
          console.error('Error format validation failed:', e);
        }
      },
    },
    mutations: {
      retry: false,
      onError: (error) => {
        try {
          ErrorSchema.parse(error);
        } catch (e) {
          console.error('Mutation error format validation failed:', e);
        }
      },
    },
  },
});

// Types d'erreur personnalisés
export class ValidationError extends Error implements AppError {
  code = 'VALIDATION_ERROR';
  status = 400;
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends Error implements AppError {
  code = 'AUTHENTICATION_ERROR';
  status = 401;
  constructor(message: string) {
    super(message);
    this.name = 'AuthenticationError';
  }
}

export class NetworkError extends Error implements AppError {
  code = 'NETWORK_ERROR';
  status = 503;
  constructor(message: string) {
    super(message);
    this.name = 'NetworkError';
  }
}