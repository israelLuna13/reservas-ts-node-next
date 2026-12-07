import { Request, Response, NextFunction } from "express";
import { AuthRepository } from "../modules/auth/auth.repository";
import { UnauthorizedError } from "./AppError";
import { verifyJWT } from "./jwt";

const repo = new AuthRepository();
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const bearer = req.headers.authorization;

  if (!bearer?.startsWith("Bearer "))
    throw new UnauthorizedError("Not authorized");
  if (!bearer) {
    throw new UnauthorizedError("Not authorized");
  }
  const token = bearer.split(" ")[1];
  const payload = verifyJWT(token);

  console.log(payload);

  const user = await repo.findById(Number(payload.sub));

  if (!user || !user.isActive) {
    throw new UnauthorizedError("Not authorized");
  }
  req.user = user;
  next();
};
