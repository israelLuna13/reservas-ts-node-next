import { Request, Response, NextFunction } from "express";
import { AppError } from "../shared/AppError";
import { fail } from "../shared";

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json(fail(`Route ${req.method} ${req.originalUrl} not found`));
};
//valida que tipo de error es
export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json(fail(err.message));
    return;
  }
  if(typeof err === "object" && err !== null && "type" in err && err.type === "entity.parse.failed"){
    res.status(400).json(fail("Invalid Json"));
    return;
  }

  console.error(err);
  res.status(500).json(fail("Internal server error"));
};