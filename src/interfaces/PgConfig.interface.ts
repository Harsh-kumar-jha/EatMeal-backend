export interface PGConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

export interface DBOperationRespEntity {
  status: boolean;
  message: string;
  data: any
}