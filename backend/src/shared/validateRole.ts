import { Request, Response, NextFunction } from "express";
import { ForbiddenError, UnauthorizedError } from "./AppError";
import { Role } from "@prisma/client";

export const requireRole=(...roles:Role[])=>(req: Request, res: Response, next: NextFunction)=>{

    if(!req.user) throw new UnauthorizedError("Not Authorized")
    if(!roles.includes(req.user.role)) throw new ForbiddenError("Forbidden")
    next()
    

}