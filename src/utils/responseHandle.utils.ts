import { Request, Response, NextFunction, RequestHandler } from "express";
import { APIResponseEntity } from "../interfaces";
import { ServiceMethod } from "../interfaces";

export const handleResponse =
  (fn: ServiceMethod): RequestHandler =>
    (req: Request, res: Response, next: NextFunction): void => {
      fn(req)
        .then((result: APIResponseEntity) => {
          res.status(result.statusCode).json(result);
        })
        .catch(next);
    };
