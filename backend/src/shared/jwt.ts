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
  try {
    console.log(token);
    
    const decoded = jwt.verify(token, config.JWT_SECRET, {
      algorithms: ["HS256"],
    });    

    if(typeof decoded === 'object' && decoded.sub && decoded.role){
        return {sub:decoded.sub,role:decoded.role}
    }
    throw new UnauthorizedError("Invalid or expired token") 
  } catch(error) {
    //console.log(error);
    throw new UnauthorizedError("Invalid or expired token");
  }
};