import { Request,Response } from "express"; 
import { ReservationsService } from "./reservations.service";
import { CreateReservationDto } from "./reservation.schema";
import { UnauthorizedError } from "../../shared/AppError";
import { ok } from "../../shared";

export class ReservationController {
  constructor(private service: ReservationsService) {}

  create = async (
    req: Request<{}, unknown, CreateReservationDto>,
    res: Response,
  ) => {
    
    if (!req.user) throw new UnauthorizedError();
    const response = await this.service.create(req.user.id, req.body);
    res.status(201).json(ok("Reservation created successfully", response));
  };
}