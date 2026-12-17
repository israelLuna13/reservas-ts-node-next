import { ReservationRepository } from "./reservation.repository";
import { CreateReservationDto } from "./reservation.schema";
import { BadRequestError, ConflictError, NotFoundError } from "../../shared/AppError";

export class ReservationsService {
  constructor(private repo: ReservationRepository) {}

  async create(userId: number, dto: CreateReservationDto) {
    const reservation= await this.repo.createIfFree(userId,dto)

    if (!reservation) throw new ConflictError("The resource is already booked for that time range");
        return reservation;
    // if (dto.endsAt <= dto.startsAt) throw new BadRequestError("Invalid Dates");

    // if (dto.startsAt <= new Date()) throw new BadRequestError("Invalid Date");
    // const resource = await this.repo.findResourceById(dto.resourceId);

    // if(!resource) throw new NotFoundError("Not Found");

    // if(!resource.isActive) throw new ConflictError("User is not active")
    
    // const overlap = await this.repo.findOverlapping(dto.resourceId,dto.startsAt,dto.endsAt)

    // if(overlap) throw new ConflictError("Overlap");

    // return this.repo.create(userId,dto)
    
    
  }
}
