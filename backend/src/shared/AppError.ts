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