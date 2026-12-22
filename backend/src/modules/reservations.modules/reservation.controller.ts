import { Request,Response } from "express"; 
import { ReservationsService } from "./reservations.service";
import { CancelParams, CreateReservationDto, ListReservationsQueryDto, listReservationsQuerySchema } from "./reservation.schema";
import { ConflictError, NoContent, UnauthorizedError } from "../../shared/AppError";
import { ok } from "../../shared";
import { getQuery } from "../../shared/validate";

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

  get= async( req: Request,
    res: Response,)=>{
      
       if (!req.user) throw new UnauthorizedError();
       const { id,role} = req.user
       const response = await this.service.getByRol(id,role)
       res.status(200).json(ok("Reservations got successfully",response))

  }

  list= async(req: Request,
    res: Response,)=>{
       if (!req.user) throw new UnauthorizedError();
       const query = getQuery<ListReservationsQueryDto>(res)
      const { id,role} = req.user
      const response = await this.service.list({id,role},query)
      res.status(200).json(ok("Data retrieved successfully",response))

    }

    cancelled=async(req: Request,
    res: Response)=>{
     if (!req.user) throw new UnauthorizedError();
     const id = Number(req.params.id)
     const reservation = await this.service.cancel(id,req.user)
      res.status(200).json(ok("The reservation were cancelled",reservation))
    }
}