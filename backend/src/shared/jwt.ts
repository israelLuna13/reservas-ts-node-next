import jwt from 'jsonwebtoken'
import {StringValue} from 'ms'
import { config } from '../config'
import { Role } from '@prisma/client';
import { UnauthorizedError } from './AppError';
type UserPayload = {
  sub: string;
  role: Role;
}
export const generateJWT =(payload:UserPayload)=>{

    const token = jwt.sign(payload,config.JWT_SECRET,{
        algorithm:'HS256',
        expiresIn:config.JWT_EXPIRES_IN as StringValue
    })
    return token
}

export const verifyJWT = (token: string): UserPayload => {
  let decoded;
  try {
     decoded = jwt.verify(token, config.JWT_SECRET, {
      algorithms: ["HS256"],
    });   
  } catch(error) {
    throw new UnauthorizedError("Invalid or expired token");
  }

   if(typeof decoded === 'string' || !decoded.sub ||!decoded.role){
        throw new UnauthorizedError("Invalid or expired token");
    }

    return {sub:decoded.sub, role:decoded.role as Role}
};