export {}; // Forces this file to be treated as a module

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DB_USER: string;
      DB_PASSWORD: string;
      DB_NAME: string;
      DB_PORT: string;
      DATABASE_URL: string;
      TMDB_API_KEY: string;
      TMDB_TOKEN: string;
      NODE_ENV: 'development' | 'production' | 'test';
    }
  }
}
