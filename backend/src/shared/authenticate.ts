import { Role, User } from "@prisma/client"
import { Request,Response,NextFunction } from "express"
import jwt from 'jsonwebtoken'
import { config } from "../config"
import { AuthRepository } from "../modules/auth/auth.repository"
import { UnauthorizedError } from "./AppError"

//we put the atribute user in the req to get acces from other files
interface publicUserSelect{
     id: number,
  name: string,
  email: string,
  isActive: boolean,
  role: Role,
  createdAt: Date,
};



const repo = new AuthRepository()
export const authenticate = async(req:Request,res:Response,next:NextFunction)=>{
   
    //we get the bearer with the token from the headers
    const bearer = req.headers.authorization
   
    //we validate if there is token
    if(!bearer){
        throw new UnauthorizedError("Not authorized")
    }
    //we get the token and we take the parte with the token
    const token = bearer.split(' ')[1]

    try {
        //we decoded the token and we validate if decoded is objet and it have de property id
        const decoded = jwt.verify(token,config.JWT_SECRET)
        if(typeof decoded === 'object' && decoded.id){
            //we get the information the user only id , name and email
            const user= await repo.findById(decoded.id)

            // we put the user en el req
            if(user){
                req.user = user
                next()
            }else{

                 throw new UnauthorizedError("Not authorized")
            }
        }
        
    } catch (error) {
         throw new UnauthorizedError("Not authorized")
    }
}