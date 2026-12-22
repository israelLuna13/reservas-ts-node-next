import { Prisma, ReservationStatus } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { CancelParams, CreateReservationDto } from "./reservation.schema";
import { ConflictError, NotFoundError } from "../../shared/AppError";
function isOverlapViolation(err: unknown): boolean {
  return (
    err instanceof Prisma.PrismaClientUnknownRequestError &&
    err.message.includes("reservations_no_overlap")
  ) 
  
}
export class ReservationRepository {
  getAll(){
    return prisma.reservation.findMany()
  }
  getByUser(userId:number){
    return prisma.reservation.findMany({
      where:{
        userId
      }
    })
  }

  getById(reservationId:number){
    return prisma.reservation.findUnique({where:{id:reservationId}})
  }


findMany(where: Prisma.ReservationWhereInput, skip: number, take: number) {
  return prisma.reservation.findMany({
    where,
    skip,
    take,
    orderBy: [{ startsAt: "desc" }, { id: "desc" }],
  });
}

count(where: Prisma.ReservationWhereInput) {
  return prisma.reservation.count({ where });
}

  async createIfFree(userId: number, dto: CreateReservationDto) {
    try {
      // transaccion - atomicidad (todo o nada)
      //sin el update todas se ejecutarian al mismo tiempo sin que una se entere de la otra
      return await prisma.$transaction(async (tx) => {
        const rows = await tx.$queryRaw<
          { id: number; is_active: boolean }[]
        >`SELECT id , is_active FROM resources WHERE id = ${dto.resourceId} FOR UPDATE`; // for update pone las operaciones en fila y no se ejecutan al mismo tiempo

        const resource = rows[0];
        if (!resource) throw new NotFoundError("Resource not found");
        if (!resource.is_active)
          throw new ConflictError("Resource is not active");

        const overlap = await tx.reservation.findFirst({
          where: {
            resourceId: dto.resourceId,
            status: { not: ReservationStatus.CANCELLED },
            startsAt: { lt: dto.endsAt },
            endsAt: { gt: dto.startsAt },
          },
        });
        if (overlap) return null;

        return tx.reservation.create({
          data: {
            userId,
            resourceId: dto.resourceId,
            startsAt: dto.startsAt,
            endsAt: dto.endsAt,
            status: ReservationStatus.CONFIRMED,
          },
        });
      });
    } catch (err) {
      if (isOverlapViolation(err)) return null;

      throw err;
    }
  }

   async cancel(id:number){
    const {count} = await prisma.reservation.updateMany({
      where:{
        id,
        status:{not:ReservationStatus.CANCELLED}
      },
      data:{status:ReservationStatus.CANCELLED}
    })
      return count
  }

}
