import { Prisma, ReservationStatus } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { CreateReservationDto } from "./reservation.schema";
import { ConflictError, NotFoundError } from "../../shared/AppError";

export class ReservationRepository {
  async createIfFree(userId: number, dto: CreateReservationDto) {
    try {
      return await prisma.$transaction(async (tx) => {
        const rows = await tx.$queryRaw<
          { id: number; is_active: boolean }[]>
          `SELECT id , is_active FROM resources WHERE id = ${dto.resourceId} FOR UPDATE`;

        const resource = rows[0];
        if (!resource) throw new NotFoundError("Resource not found");
        console.log(resource.is_active);
        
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
      if (
        err instanceof Prisma.PrismaClientUnknownRequestError &&
        err.message.includes("reservations_no_overlap")
      ) {
        return null; // o: throw new ConflictError("...")
      }
      throw err;
    }
  }
}
