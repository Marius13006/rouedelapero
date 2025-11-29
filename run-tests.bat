@echo off
set NODE_ENV=test
set DATABASE_URL=postgresql://test:test@localhost:5432/test_db
set SESSION_SECRET=test_secret
set REDIS_URL=redis://localhost:6379
set VITE_API_URL=http://localhost:3001
set VITE_APP_URL=http://localhost:3000
npm test