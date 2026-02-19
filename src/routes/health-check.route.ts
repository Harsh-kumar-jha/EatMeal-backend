import { Router } from "express";
import { HealthCheckController } from "../controllers";
import { RouteDefinition } from "../interfaces";
import { HTTPRequestMethodEnumEntity, registerRoutes } from "../utils";

export const healthCheckRoute = Router();
const ctrl = new HealthCheckController();

const routes: RouteDefinition[] = [
  {
    path: "/",
    method: HTTPRequestMethodEnumEntity.GET,
    middlewares: [],
    handler: ctrl.healthCheck,
  },
];

registerRoutes(healthCheckRoute, routes);