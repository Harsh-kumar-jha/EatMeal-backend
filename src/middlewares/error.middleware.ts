import { NextFunction, Request, Response } from "express";
import { HttpException } from "../exceptions";
import { MESSAGES, STATUSCODE } from "../utils";

export const ErrorMiddleware = (error: HttpException, req: Request, res: Response, next: NextFunction) => {
  try {
    const status: boolean = error.status || false;
    const statusCode: number = error.statusCode || STATUSCODE.INTERNAL_SERVER_ERROR;
    const message: string = error.message || MESSAGES.backendErrorOccurs;
    const data: any = {};
    // add logs

    res.status(statusCode).json({ status, statusCode, message, data })
  } catch (error) {
    next(error);
  }
}