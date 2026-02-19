import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import { apiRouter } from "./routes";

export class App {
  public readonly app: Application;

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.registerDatabase();
    this.initializeRoutes();
  }

  private initializeMiddlewares(): void {
    this.app.use(helmet());
    this.app.use(cors({}));
    this.app.use(express.json({ limit: "16kb" }));
    this.app.use(express.urlencoded({ extended: true }));
  }

  private registerDatabase(): void {
    this.app.use("/api/v1", apiRouter);
  }

  private initializeRoutes(): void { }

}