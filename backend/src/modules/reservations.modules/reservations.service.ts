import { ReservationRepository } from "./reservation.repository";
import { CreateReservationDto, ListReservationsQueryDto } from "./reservation.schema";
import { BadRequestError, ConflictError } from "../../shared/AppError";
import { Prisma, Role } from "@prisma/client";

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
}
