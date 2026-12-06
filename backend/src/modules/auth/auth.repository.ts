import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { CreateUserData } from "./auth.schema";
import { ConflictError } from "../../shared/AppError";

const publicUserSelect={
     id: true,
  name: true,
  email: true,
  isActive: true,
  role: true,
  createdAt: true,
} as const;


export class AuthRepository {
  findByEmail(email: string) {
    return prisma.user.findUnique({
      where: {
        email,
      },
    });
  }
  findById(id: number) {
    return prisma.user.findUnique({
      where: {
        id,
      },
      select: publicUserSelect,
    });
  }
  async create(data: CreateUserData) {
    try {
      return await prisma.user.create({ data, select: publicUserSelect });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    throw new ConflictError("Email already registered");
  }
  throw error;
    }
  }
}

