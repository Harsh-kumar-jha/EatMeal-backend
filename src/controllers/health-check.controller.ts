import { handleResponse } from "../utils";
import { HealthCheckService } from "../services";

export class HealthCheckController {
  private readonly service = new HealthCheckService();

  public healthCheck = handleResponse(this.service.healthCheck);
}
