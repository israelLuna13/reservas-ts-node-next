import express from "express"
import { validate } from "../../shared/validate"
import { loginShema, registerSchema } from "./auth.schema"
import { authController , authenticate} from "../../container"

const route = express.Router()

route.post("/register",validate(registerSchema),authController.register)
route.post("/login",validate(loginShema),authController.login)
// route.post("/token",controller.testToken)
// route.get("/me", authenticate,controller.me);


export default route