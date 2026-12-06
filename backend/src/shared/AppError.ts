export class AppError extends Error{
    constructor(public statusCode:number, message:string){
        super(message)
    }
}

//subclases con diferentes tipos de error
export class NotFoundError extends AppError {
  constructor(message = "Resource not found") {
    super(404, message);
  }
}
  //subclases con diferentes tipos de error
export class FailJson extends AppError {
  constructor(message = "Json fail") {
    super(400, message);
  }
}

export class ConflictError extends AppError {
  constructor(message = "Json fail") {
    super(409, message);
  }
}
  export class UnauthorizedError extends AppError {
  constructor(message = "Json fail") {
    super(401, message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Access denegate") {
    super(403, message);
  }
}