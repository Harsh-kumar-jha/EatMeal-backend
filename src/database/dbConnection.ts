import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../configs";
import { entities } from "./entities";

export const AppDataSource = new DataSource({
  type: env.DATABASE.DATABASE_TYPE,
  host: env.DATABASE.DATABASE_HOST,
  port: env.DATABASE.DATABASE_PORT,
  username: env.DATABASE.DATABASE_USERNAME,
  password: env.DATABASE.DATABASE_PASSWORD,
  database: env.DATABASE.DATABASE_NAME,
  entities,
  migrations: [
    "src/database/migrations/*.ts",
    "dist/database/migrations/*.js",
  ],
  synchronize: false,
  logging: env.NODE_ENV === "development",
});
