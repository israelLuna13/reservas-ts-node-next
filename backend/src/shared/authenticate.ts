import { Request, Response, NextFunction } from "express";
import { UnauthorizedError } from "./AppError";
import { verifyJWT } from "./jwt";
import { Role } from "@prisma/client";

 type AuthUser = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
  role: Role;
  createdAt: Date;
};
export const createAuthenticate =(repo: { findById(id: number): Promise<AuthUser | null> }) => async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const bearer = req.headers.authorization;

  if (!bearer?.startsWith("Bearer ")){
      throw new UnauthorizedError("Not authorized");


  }
  
  const token = bearer.split(" ")[1];
  const payload = verifyJWT(token);

  const user = await repo.findById(Number(payload.sub));

  if (!user || !user.isActive) {
    
    throw new UnauthorizedError("Not authorized");
  }
  req.user = user;
  next();
};
