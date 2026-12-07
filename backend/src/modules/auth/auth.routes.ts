import express from "express"
import { AuthRepository } from "./auth.repository"
import { AuthService } from "./auth.service"
import { AuthController } from "./auth.controller"
import { validate } from "../../shared/validate"
import { loginShema, registerSchema } from "./auth.schema"
import { authenticate } from "../../shared/authenticate"

const route = express.Router()

const repo = new AuthRepository()
const service = new AuthService(repo)
const controller = new AuthController(service)

route.post("/register",validate(registerSchema),controller.register)
route.post("/login",validate(loginShema),controller.login)
route.post("/token",controller.testToken)
route.get("/me", authenticate, controller.me);


export default route