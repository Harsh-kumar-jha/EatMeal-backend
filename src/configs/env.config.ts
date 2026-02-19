import dotenv from "dotenv";
import path from "path";
import { DatabaseType } from "../utils";
import { EnvConfig } from "../interfaces";

dotenv.config({
  path: path.resolve(process.cwd(), ".env.local"),
});

dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});

const getEnv = (key: string, fallback?: string): string => {
  const value = process.env[key] || fallback;
  if (!value) {
    throw new Error(`Missing required environment variable: ${ key }`);
  }
  return value;
};

export function parseDatabaseType(value: string): DatabaseType {
  if (Object.values(DatabaseType).includes(value as DatabaseType)) {
    return value as DatabaseType;
  }
  throw new Error(`Invalid DATABASE_TYPE: ${ value }`);
}


export const env: EnvConfig = {
  NODE_ENV: (process.env.ENVIRONMENT) || "development",
  PORT: parseInt(getEnv("PORT", "8000")),
  DATABASE: {
    DATABASE_URL: (getEnv("DATABASE_URL", "url")),
    DATABASE_HOST: (getEnv("DATABASE_HOST", "localhost")),
    DATABASE_PORT: parseInt(getEnv("DATABASE_PORT", "5432")),
    DATABASE_USERNAME: (getEnv("DATABASE_USERNAME", "root")),
    DATABASE_PASSWORD: (getEnv("DATABASE_PASSWORD", "root")),
    DATABASE_NAME: (getEnv("DATABASE_NAME", "testDB")),
    DATABASE_TYPE: parseDatabaseType(getEnv("DATABASE_TYPE", "mysql")),
  }

};
