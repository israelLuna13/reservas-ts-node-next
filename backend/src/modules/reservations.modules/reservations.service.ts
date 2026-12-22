import { ReservationRepository } from "./reservation.repository";
import { CancelParams, CreateReservationDto, ListReservationsQueryDto } from "./reservation.schema";
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "../../shared/AppError";
import { Prisma, ReservationStatus, Role } from "@prisma/client";

export class ReservationsService {
  constructor(private repo: ReservationRepository, private now: ()=> Date =()=> new Date()) {}

  async create(userId: number, dto: CreateReservationDto) {
    if(dto.startsAt <= this.now()) throw new BadRequestError("Start date must be in the future")
    const reservation= await this.repo.createIfFree(userId,dto)

    if (!reservation) throw new ConflictError("The resource is already booked for that time range");
    return reservation;
  }

  async getByRol(userId:number, role:Role){
    if(role === 'ADMIN'){
      return await this.repo.getAll()
    }
    return await this.repo.getByUser(userId)
  }
async list(user: { id: number; role: Role }, query: ListReservationsQueryDto) {
  
  
  const userId = user.role === Role.ADMIN ? query.userId : user.id;
  const where: Prisma.ReservationWhereInput = {
    userId,
    status:query.status,
    resourceId: query.resourceId,
    startsAt: { gte: query.from, lte: query.to },
  };
  const skip = (query.page - 1) * query.limit
  const [items, total] = await Promise.all([ this.repo.findMany(where,skip,query.limit), this.repo.count(where) ])

  return { items, meta: { total, page:query.page, limit:query.limit, totalPages: Math.ceil(total / query.limit) } }
}

async cancel(id:number, user:{id:number,role:Role}){
  const reservation = await this.repo.getById(id)
  if(!reservation) throw new NotFoundError("Reservation not found")

  if(user.role !== Role.ADMIN && reservation.userId !== user.id ) throw new ForbiddenError("You cannot cancel this reservation")

    if(reservation.startsAt <= this.now()) throw new BadRequestError("Cannot cancel a reservation that has already started")
    if(reservation.status === ReservationStatus.CANCELLED) throw new ConflictError("The reservation was already cancelled.")
      const count =  await this.repo.cancel(id)
      if(count === 0) throw new ConflictError("The reservation was already cancelled")


      return {...reservation,status:ReservationStatus.CANCELLED}

}
}
