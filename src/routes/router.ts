import { Router } from "express";
import { healthCheckRoute } from "./health-check.route";

export const apiRouter = Router();

apiRouter.use("/health-check", healthCheckRoute);
