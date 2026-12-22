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
export class FailJson extends AppError {
  constructor(message = "Json fail") {
    super(400, message);
  }
}
export class BadRequestError extends AppError {
  constructor(message = "") {
    super(400, message);
  }
}


export class ConflictError extends AppError {
  constructor(message = "") {
    super(409, message);
  }
}
  export class UnauthorizedError extends AppError {
  constructor(message = "Invalid Credentials") {
    super(401, message);
  }
}

 export class NoContent extends AppError {
  constructor(message = "No Content/Idempotencia") {
    super(204, message);
  }
}


export class ForbiddenError extends AppError {
  constructor(message = "Access denegate") {
    super(403, message);
  }


}

export class Conflict extends AppError{
  constructor(message="Unprocessable Entity"){
    super(422,message)
  }
}