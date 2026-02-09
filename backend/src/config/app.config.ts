import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  database: {
    url: process.env.DATABASE_URL || 'postgresql://plsql_user:plsql_password@localhost:5432/plsql_game',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'change-this-secret-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  },
  codeExecution: {
    timeout: parseInt(process.env.CODE_EXECUTION_TIMEOUT || '30000', 10),
    maxLength: parseInt(process.env.MAX_CODE_LENGTH || '10000', 10),
  },
};
