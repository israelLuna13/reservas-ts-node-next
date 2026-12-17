import { AuthController } from "./modules/auth/auth.controller";
import { AuthRepository } from "./modules/auth/auth.repository";
import { AuthService } from "./modules/auth/auth.service";
import { ReservationController } from "./modules/reservations.modules/reservation.controller";
import { ReservationRepository } from "./modules/reservations.modules/reservation.repository";
import { ReservationsService } from "./modules/reservations.modules/reservations.service";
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

const reservationRepo = new ReservationRepository()
const reservationService = new ReservationsService(reservationRepo)

export const reservationController= new ReservationController(reservationService)