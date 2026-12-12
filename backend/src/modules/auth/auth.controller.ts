import type { Request, Response, NextFunction } from "express";
import { AuthService } from "./auth.service";
import { LoginDto, RegisterDto } from "./auth.schema";
import { ok } from "../../shared";
import { verifyJWT } from "../../shared/jwt";

export class AuthController{

    constructor(private service:AuthService){}

    register = async(req: Request<{}, unknown, RegisterDto>, res: Response, next: NextFunction)=>{
        const response = await this.service.register(req.body)
        res.status(201).json(ok("User registered successfully",response))
    }

    login= async(req: Request<{}, unknown, LoginDto>, res: Response, next: NextFunction)=>{
        const response = await this.service.login(req.body)
         res.status(200).json(ok("login successfully",response))

    }

//     testToken = async(req: Request, res: Response, next: NextFunction)=>{
//         const {token} = req.body
//         const response =   verifyJWT(token)
//         console.log(response);
        
//         res.status(200).json(ok("token correcto",response))

//     }
//     me = async (req: Request, res: Response) => {
//   res.status(200).json(ok("Current user", req.user));
// };
}