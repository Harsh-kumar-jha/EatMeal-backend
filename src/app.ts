import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import { apiRouter } from "./routes";
import { AppDataSource } from "./database";
import logger from "./loggers/logger";

export class App {
  public readonly app: Application;

  private constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
  }

  /**
   * Factory method — initializes DB before returning the App instance.
   */
  public static async create(): Promise<App> {
    const instance = new App();
    await instance.initializeDatabase();
    return instance;
  }

  private async initializeDatabase(): Promise<void> {
    try {
      if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize();
        logger.info("Database connection established successfully");
      }
    } catch (error) {
      logger.error(`Database connection failed: ${ JSON.stringify(error) }`);
      process.exit(1);
    }
  }

  private initializeMiddlewares(): void {
    this.app.use(helmet());
    this.app.use(cors({}));
    this.app.use(express.json({ limit: "16kb" }));
    this.app.use(express.urlencoded({ extended: true }));
  }

  private initializeRoutes(): void {
    this.app.use("/api/v1", apiRouter);
  }
}