import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { CreateReservationDto } from "./reservation.schema";

export class ReservationRepository {
  findResourceById(id: number) {
    // return prisma.$transaction(async(tx)=>{
    //     tx.resource.findUnique({
    //         where:{
    //             id
    //         }
    //     })
    // })
    return prisma.resource.findUnique({
      where: {
        id,
      },
    });
  }

  findOverlapping(resourceId: number, startsAt: Date, endsAt: Date) {
    return prisma.reservation.findFirst({
      where: {
        resourceId,
        status: { not: "CANCELLED" },
        startsAt: { lt: endsAt },
        endsAt: { gt: startsAt },
      },
    });
  }

  create(userId: number, data: CreateReservationDto) {
    // return prisma.$transaction(async(tx)=>{
    //     tx.reservation.create(
    //         {data:{
    //     userId,
    //     resourceId:data.resourceId,
    //     startsAt:data.startsAt,
    //     endsAt:data.endsAt,
    //     status:'CONFIRMED'
    // }}
    //     )
    // })
    return prisma.reservation.create({
      data: {
        userId,
        resourceId: data.resourceId,
        startsAt: data.startsAt,
        endsAt: data.endsAt,
        status: "CONFIRMED",
      },
    });
  }

  async createIfFree(userId: number, dto: CreateReservationDto) {

    try {
        return await prisma.$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM resources WHERE id = ${dto.resourceId} FOR UPDATE`;
      const overlap = await tx.reservation.findFirst({
        where: {
          resourceId: dto.resourceId,
          status: { not: "CANCELLED" },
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
          status: "CONFIRMED",
        },
      });
    });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientUnknownRequestError &&
        err.message.includes("reservations_no_overlap")) {
      return null; // o: throw new ConflictError("...")
    }
    throw err;

    }
  }
}
