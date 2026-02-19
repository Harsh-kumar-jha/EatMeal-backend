import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import path from "path";
import { entities } from "./entities";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const MigrationDataSource = new DataSource({
  type: (process.env.DATABASE_TYPE as any) || "postgres",
  host: process.env.DATABASE_HOST || "localhost",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  username: process.env.DATABASE_USERNAME || "root",
  password: process.env.DATABASE_PASSWORD || "root",
  database: process.env.DATABASE_NAME || "testDB",
  entities,
  migrations: [
    "src/database/migrations/*.ts",
    "src/database/migrations/*.js",
  ],
  synchronize: false,
  logging: true,
});

export default MigrationDataSource;
