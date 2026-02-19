import { DatabaseType } from "../utils";

export interface EnvConfig {
  NODE_ENV: string;
  PORT: number;
  DATABASE: DatabaseEntity;
};

export interface DatabaseEntity {
  DATABASE_URL: string;
  DATABASE_HOST: string;
  DATABASE_PORT: number;
  DATABASE_USERNAME: string;
  DATABASE_PASSWORD: string;
  DATABASE_NAME: string;
  DATABASE_TYPE: DatabaseType;
}