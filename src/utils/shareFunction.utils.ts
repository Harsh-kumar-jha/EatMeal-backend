import { NextFunction, Router, Request, Response } from "express";
import { RouteDefinition, ServiceMethod } from "../interfaces";

export const registerRoutes = (router: Router, routes: RouteDefinition[]) => {
  routes.forEach(route => {
    const middlewares = route.middlewares || [];
    router[route.method](route.path, ...middlewares, route.handler);
  });
}

export const handlerRequest = (func: ServiceMethod) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const resp = await func(req);
      res.status(resp.statusCode).json(resp);
    } catch (error) {
      next(error);
    }
  }
}
