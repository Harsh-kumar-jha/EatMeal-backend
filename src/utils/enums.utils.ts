export enum ERRORMESSAGE {
  INTERNAL_SERVER_ERROR = "Internal Server Error"
}

export enum STATUSCODE {
  INTERNAL_SERVER_ERROR = 500,
  OK = 200,
  CREATE = 201,
  NOT_FOUND = 404,
  BAD_REQUEST = 400
}

export enum HTTPRequestMethodEnumEntity {
  GET = "get",
  POST = "post",
  PUT = "put",
  PATCH = "patch",
  DELETE = "delete",
}

export enum DatabaseType {
  POSTGRES = "postgres",
  MYSQL = "mysql",
  MARIADB = "mariadb",
  SQLITE = "sqlite",
  MONGODB = "mongodb",
  SQLSERVER = "mssql",
  ORACLE = "oracle",
}

export enum UserRole {
  ADMIN = "admin",
  USER = "user",
  VENDOR = "vendor",
}

export enum EntitiesName {
  USER = "users"
}