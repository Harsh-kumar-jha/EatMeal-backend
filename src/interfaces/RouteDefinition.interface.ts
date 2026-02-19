import { RequestHandler, Request } from "express";
import { HTTPRequestMethodEnumEntity } from "../utils";
import { APIResponseEntity } from "./ApiResponse.interface";

export interface RouteDefinition {
  path: string;
  method: HTTPRequestMethodEnumEntity.GET | HTTPRequestMethodEnumEntity.POST | HTTPRequestMethodEnumEntity.PUT | HTTPRequestMethodEnumEntity.PATCH | HTTPRequestMethodEnumEntity.DELETE;
  middlewares?: RequestHandler[];
  handler: RequestHandler;
}

export type ServiceMethod = (req: Request) => Promise<APIResponseEntity>;