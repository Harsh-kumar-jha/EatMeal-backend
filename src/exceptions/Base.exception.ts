export class HttpException extends Error {
  public status: boolean;
  public statusCode: number;
  public override message: string;
  public data: any;

  constructor(status: boolean, statusCode: number, message: string, data: any) {
    super(message);
    this.status = status;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }
}