import { ReservationRepository } from "./reservation.repository";
import { CreateReservationDto } from "./reservation.schema";
import { BadRequestError, ConflictError } from "../../shared/AppError";

export class ReservationsService {
  constructor(private repo: ReservationRepository, private now: ()=> Date =()=> new Date()) {}

  async create(userId: number, dto: CreateReservationDto) {
    if(dto.startsAt <= this.now()) throw new BadRequestError("Start date must be in the future")
    const reservation= await this.repo.createIfFree(userId,dto)

    if (!reservation) throw new ConflictError("The resource is already booked for that time range");
        return reservation;
 
    
  }
}
