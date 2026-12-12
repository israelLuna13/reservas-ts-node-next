import { AuthController } from "./modules/auth/auth.controller";
import { AuthRepository } from "./modules/auth/auth.repository";
import { AuthService } from "./modules/auth/auth.service";
import { ResourceController } from "./modules/resorces.module/resource.controller";
import { ResourceRepository } from "./modules/resorces.module/resource.repository";
import { ResourceService } from "./modules/resorces.module/resource.service";
import { createAuthenticate } from "./shared/authenticate";


const authRepo = new AuthRepository()
const authService = new AuthService(authRepo)
export const authController = new AuthController(authService)

export const authenticate = createAuthenticate(authRepo);

const resourceRepo = new ResourceRepository();
const resourceService = new ResourceService(resourceRepo);
export const resourceController = new ResourceController(resourceService);