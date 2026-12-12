import jwt from 'jsonwebtoken'
import {StringValue} from 'ms'
import { config } from '../config'
import { UnauthorizedError } from './AppError';
import { PayloadSchema } from '../modules/auth/auth.schema';
type UserPayload = {
  sub: string;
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

      const result = PayloadSchema.safeParse(decoded)
      if(!result.success){
        throw new UnauthorizedError()
      }

  } catch(error) {
    throw new UnauthorizedError("Invalid or expired token");
  }

   if(typeof decoded === 'string' || !decoded.sub ||!decoded.role){
        throw new UnauthorizedError("Invalid or expired token");
    }

    return {sub:decoded.sub}
};