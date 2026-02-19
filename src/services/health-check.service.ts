import { Request } from "express";
import { APIResponseEntity } from "../interfaces";
import { loggerInfo } from "../loggers";
import { MESSAGES, STATUSCODE } from "../utils";

export class HealthCheckService {

  public healthCheck = async (req: Request): Promise<APIResponseEntity> => {
    try {
      loggerInfo(`HealthCheckService :: healthCheck :: start`);

      loggerInfo(`HealthCheckService :: healthCheck :: end`);
      return {
        status: true,
        statusCode: STATUSCODE.OK,
        message: MESSAGES.healthCheckSuccess,
        data: {}
      }
    } catch (error: any) {
      loggerInfo(`healthCheck :: error :: ${ JSON.stringify(error) }`);
      return {
        status: false,
        statusCode: STATUSCODE.INTERNAL_SERVER_ERROR,
        message: MESSAGES.backendErrorOccurs,
        data: {}
      }
    }
  }
}